// Generates monochrome (dark, CodeRabbit-inspired) social + thumbnail images for
// every blog post at build time.
//
//   OG image  -> public/og/<slug>-<lang>.png     (1200x630, dipakai di meta tag)
//   Thumbnail -> public/thumb/<slug>-<lang>.webp (1200x675, dipakai di UI)
//   + default -> public/og/default.png, public/thumb/default.webp
//
// Run automatically via the `prebuild` / `predev` scripts in package.json.
import { mkdirSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const blogDir = join(root, "src/content/blog");
const ogDir = join(root, "public/og");
const thumbDir = join(root, "public/thumb");

const OG = { width: 1200, height: 630 };
const THUMB = { width: 1200, height: 675 };

const FONT = "Arial, Helvetica, 'Liberation Sans', 'DejaVu Sans', 'Noto Sans', sans-serif";

// Grey base (zinc-800) instead of near-black so the thumbnail stays legible
// against the near-black dark-mode cards (#0A0A0A). Dependent tones (border,
// pill) are lifted accordingly to keep contrast on the lighter backdrop.
const COLOR = {
  bg: "#27272A",
  grid: "#FFFFFF",
  title: "#FAFAFA",
  muted: "#D4D4D8",
  faint: "#A1A1AA",
  stroke: "#3F3F46",
  chipBg: "#303035",
  chipText: "#E4E4E7",
};

// Real brand mark, inlined from public/logo.svg (viewBox 1.5 1.5 21 21) so the
// generated images always use the actual logo instead of a stand-in icon.
const LOGO = {
  viewBox: "1.5 1.5 21 21",
  paths:
    `<path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" fill="none" stroke="${COLOR.title}" stroke-width="2"/>` +
    `<path d="M13.9137 15.1001L15.32 11.1939C15.8932 9.60167 14.353 8.06149 12.7608 8.6347L8.85455 10.0409C7.1758 10.6453 7.39162 13.085 9.15038 13.3853C9.87655 13.5093 10.4454 14.0781 10.5694 14.8043C10.8696 16.5631 13.3094 16.7789 13.9137 15.1001Z" fill="transparent" stroke="${COLOR.title}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
};

/* ------------------------------- frontmatter ------------------------------ */

function unquote(value) {
  const v = value.trim();
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
    return v.slice(1, -1);
  }
  return v;
}

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const out = {};
  for (const line of match[1].split(/\r?\n/)) {
    const m = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!m) continue;
    const key = m[1];
    const value = m[2].trim();
    if (value.startsWith("[") && value.endsWith("]")) {
      out[key] = value
        .slice(1, -1)
        .split(",")
        .map((s) => unquote(s))
        .filter(Boolean);
    } else {
      out[key] = unquote(value);
    }
  }
  return out;
}

function readPosts() {
  const files = readdirSync(blogDir).filter((f) => f.endsWith(".mdx"));
  const posts = [];
  for (const file of files) {
    const base = file.replace(/\.mdx$/, "");
    let slug = base;
    let lang = "id";
    if (base.endsWith(".en")) {
      lang = "en";
      slug = base.slice(0, -3);
    } else if (base.endsWith(".id")) {
      lang = "id";
      slug = base.slice(0, -3);
    }

    const data = parseFrontmatter(readFileSync(join(blogDir, file), "utf8"));
    if (data.draft === "true") continue; // skip drafts, like getAllPosts()

    const tags = Array.isArray(data.tags) ? data.tags : [];
    posts.push({
      slug,
      lang,
      title: data.title || slug,
      tags,
    });
  }
  return posts;
}

/* --------------------------------- svg text -------------------------------- */

const xmlEscape = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c],
  );

// Rough per-glyph width estimation, only used for wrapping the headline where a
// few pixels of error are invisible. Badges are measured for real (below).
function charWidth(ch, size) {
  if (ch === " ") return size * 0.28;
  if ("iljtI.,'!|;:".includes(ch)) return size * 0.3;
  if ("frt".includes(ch)) return size * 0.36;
  if ("mw".includes(ch)) return size * 0.88;
  if ("MW".includes(ch)) return size * 0.92;
  if (ch >= "A" && ch <= "Z") return size * 0.7;
  return size * 0.58;
}

function measure(text, size) {
  let width = 0;
  for (const ch of text) width += charWidth(ch, size);
  return width;
}

// Measures the *actual* rendered width of a string by rasterising it through the
// same sharp/SVG pipeline used for the final image, then reading the pixels.
// This keeps badge pills pixel-accurate regardless of which font gets resolved.
const widthCache = new Map();
async function textWidthPx(text, size, weight = 700, letterSpacing = 0) {
  const key = `${text}\u0000${size}\u0000${weight}\u0000${letterSpacing}`;
  if (widthCache.has(key)) return widthCache.get(key);

  const pad = 60;
  const canvasW = Math.ceil(String(text).length * size * 1.6) + pad * 2;
  const canvasH = Math.ceil(size * 3);
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${canvasW}" height="${canvasH}">` +
    `<rect width="${canvasW}" height="${canvasH}" fill="#000"/>` +
    `<text x="${pad}" y="${Math.round(size * 2)}" font-family="${FONT}" font-size="${size}" ` +
    `font-weight="${weight}" letter-spacing="${letterSpacing}" fill="#fff">${xmlEscape(text)}</text></svg>`;

  const { data, info } = await sharp(Buffer.from(svg))
    .raw()
    .toBuffer({ resolveWithObject: true });

  const ch = info.channels;
  let minX = Infinity;
  let maxX = -1;
  for (let y = 0; y < info.height; y++) {
    const rowBase = y * info.width;
    for (let x = 0; x < info.width; x++) {
      if (data[(rowBase + x) * ch] > 48) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
      }
    }
  }
  const width = maxX >= 0 ? maxX - minX + 1 : 0;
  widthCache.set(key, width);
  return width;
}

function wrap(text, maxWidth, size, maxLines) {
  const words = String(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let current = "";
  let i = 0;
  while (i < words.length) {
    const candidate = current ? `${current} ${words[i]}` : words[i];
    if (measure(candidate, size) <= maxWidth || !current) {
      current = candidate;
      i += 1;
    } else {
      lines.push(current);
      current = "";
    }
    if (lines.length === maxLines) break;
  }
  if (lines.length < maxLines && current) lines.push(current);

  const consumed = lines.join(" ");
  if (consumed.length < String(text).trim().length && lines.length) {
    let last = lines[lines.length - 1];
    while (last.length > 1 && measure(`${last}…`, size) > maxWidth) last = last.slice(0, -1);
    lines[lines.length - 1] = `${last}…`;
  }
  return lines;
}

function truncate(text, maxWidth, size) {
  let out = String(text);
  if (measure(out, size) <= maxWidth) return out;
  while (out.length > 1 && measure(`${out}…`, size) > maxWidth) out = out.slice(0, -1);
  return `${out}…`;
}

/* --------------------------------- layout ---------------------------------- */

async function chip({ x, y, height, text, size, anchor = "start" }) {
  const padX = 18;
  const label = String(text);
  const width = Math.round((await textWidthPx(label, size, 600, 1)) + padX * 2);
  const rx = height / 2;
  const textX = anchor === "end" ? x - padX : x + padX;
  const rectX = anchor === "end" ? x - width : x;
  return {
    width,
    svg:
      `<rect x="${rectX}" y="${y}" width="${width}" height="${height}" rx="${rx}" ` +
      `fill="${COLOR.chipBg}" stroke="${COLOR.stroke}" stroke-width="1.5"/>` +
      `<text x="${textX}" y="${y + height / 2 + size * 0.35}" font-family="${FONT}" ` +
      `font-size="${size}" font-weight="600" letter-spacing="1" fill="${COLOR.chipText}" ` +
      `text-anchor="${anchor === "end" ? "end" : "start"}">${xmlEscape(label)}</text>`,
  };
}

async function buildSvg({ title, tags, lang, variant }) {
  const { width, height } = variant === "og" ? OG : THUMB;
  const padX = 72;
  const contentW = width - padX * 2;

  const titleSize = variant === "og" ? 62 : 64;
  const titleLineH = Math.round(titleSize * 1.2);
  const titleLines = wrap(title, contentW, titleSize, 3);
  const titleTop = Math.round(height * 0.4);
  const titleBaselines = titleLines.map((_, i) => titleTop + i * titleLineH);
  const titleEndY = titleBaselines[titleBaselines.length - 1] + titleLineH * 0.35;

  const subtitle =
    lang === "en"
      ? "HLR & phone number lookup for Indonesia"
      : "Cek HLR & lokasi nomor HP Indonesia";
  const subtitleY = Math.min(titleEndY + 62, height - 150);

  const dividerY = height - 112;
  const rowCenter = height - 56;

  const eyebrow = (tags[0] || "blog").toString().toUpperCase();
  const bottomTags = tags.slice(1, 4).map((t) => t.toString().toUpperCase());

  // Top-right badge.
  const eyebrowChip = await chip({
    x: width - padX,
    y: 64,
    height: 44,
    text: eyebrow,
    size: 18,
    anchor: "end",
  });

  // Bottom-right tag badges, laid right to left.
  let chipsSvg = "";
  let chipCursor = width - padX;
  for (const t of bottomTags.reverse()) {
    const c = await chip({
      x: chipCursor,
      y: rowCenter - 18,
      height: 36,
      text: t,
      size: 15,
      anchor: "end",
    });
    chipsSvg = c.svg + chipsSvg;
    chipCursor -= c.width + 12;
  }

  const wordmarkW = await textWidthPx("AlatLacak", 26, 700, 0);

  const titleSvg = titleBaselines
    .map(
      (y, i) =>
        `<text x="${padX}" y="${y}" font-family="${FONT}" font-size="${titleSize}" ` +
        `font-weight="700" fill="${COLOR.title}">${xmlEscape(titleLines[i])}</text>`,
    )
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
<defs>
<pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="skewY(-10)">
<path d="M0.5 40V0.5H40" fill="none" stroke="${COLOR.grid}" stroke-opacity="0.1"/>
</pattern>
<radialGradient id="maskLeft" gradientUnits="userSpaceOnUse" cx="0" cy="${Math.round(height / 2)}" r="${Math.round(width * 0.5)}">
<stop offset="0" stop-color="#FFFFFF" stop-opacity="1"/>
<stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
</radialGradient>
<radialGradient id="maskRight" gradientUnits="userSpaceOnUse" cx="${width}" cy="${Math.round(height / 2)}" r="${Math.round(width * 0.5)}">
<stop offset="0" stop-color="#FFFFFF" stop-opacity="1"/>
<stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
</radialGradient>
<mask id="fadeLeft"><rect width="${width}" height="${height}" fill="url(#maskLeft)"/></mask>
<mask id="fadeRight"><rect width="${width}" height="${height}" fill="url(#maskRight)"/></mask>
<radialGradient id="glow" cx="80%" cy="6%" r="72%">
<stop offset="0" stop-color="#FFFFFF" stop-opacity="0.10"/>
<stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
</radialGradient>
<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="${COLOR.bg}" stop-opacity="0"/>
<stop offset="1" stop-color="${COLOR.bg}" stop-opacity="0.65"/>
</linearGradient>
</defs>
<rect width="${width}" height="${height}" fill="${COLOR.bg}"/>
<rect width="${width}" height="${height}" fill="url(#grid)" mask="url(#fadeLeft)"/>
<rect width="${width}" height="${height}" fill="url(#grid)" mask="url(#fadeRight)"/>
<g fill="none" stroke="#FFFFFF" stroke-opacity="0.05" stroke-width="1.5">
<rect x="${width - 300}" y="${height - 220}" width="240" height="240" rx="56" transform="rotate(-16 ${width - 180} ${height - 100})"/>
<circle cx="${width - 70}" cy="${height - 190}" r="86"/>
</g>
<rect width="${width}" height="${height}" fill="url(#glow)"/>
<rect width="${width}" height="${height}" fill="url(#fade)"/>
<g>
<rect x="${padX}" y="64" width="44" height="44" rx="12" fill="${COLOR.chipBg}" stroke="${COLOR.stroke}" stroke-width="1.5"/>
<svg x="${padX + 9}" y="73" width="26" height="26" viewBox="${LOGO.viewBox}">${LOGO.paths}</svg>
</g>
<text x="${padX + 60}" y="95" font-family="${FONT}" font-size="26" font-weight="700" fill="${COLOR.title}">AlatLacak</text>
<text x="${padX + 60 + wordmarkW + 10}" y="95" font-family="${FONT}" font-size="26" font-weight="400" fill="${COLOR.faint}">/ blog</text>
${eyebrowChip.svg}
${titleSvg}
<text x="${padX}" y="${subtitleY}" font-family="${FONT}" font-size="26" fill="${COLOR.muted}">${xmlEscape(truncate(subtitle, contentW, 26))}</text>
<line x1="${padX}" y1="${dividerY}" x2="${width - padX}" y2="${dividerY}" stroke="${COLOR.stroke}" stroke-width="1.5"/>
<text x="${padX}" y="${rowCenter + 8}" font-family="${FONT}" font-size="22" font-weight="500" fill="${COLOR.faint}">www.alatlacak.com</text>
${chipsSvg}
</svg>`;
}

/* ---------------------------------- main ----------------------------------- */

async function render(svg, file, format) {
  const image = sharp(Buffer.from(svg));
  if (format === "png") await image.png({ compressionLevel: 9 }).toFile(file);
  else await image.webp({ quality: 82 }).toFile(file);
}

async function main() {
  mkdirSync(ogDir, { recursive: true });
  mkdirSync(thumbDir, { recursive: true });

  const posts = readPosts();
  await Promise.all(
    posts.flatMap((post) => {
      const name = `${post.slug}-${post.lang}`;
      return [
        buildSvg({ ...post, variant: "og" }).then((svg) =>
          render(svg, join(ogDir, `${name}.png`), "png"),
        ),
        buildSvg({ ...post, variant: "thumb" }).then((svg) =>
          render(svg, join(thumbDir, `${name}.webp`), "webp"),
        ),
      ];
    }),
  );

  const fallback = { title: "AlatLacak — Cek HLR & Lokasi Nomor HP", tags: ["blog"], lang: "id" };
  await render(
    await buildSvg({ ...fallback, variant: "og" }),
    join(ogDir, "default.png"),
    "png",
  );
  await render(
    await buildSvg({ ...fallback, variant: "thumb" }),
    join(thumbDir, "default.webp"),
    "webp",
  );

  console.log(`Generated OG + thumbnail images for ${posts.length} post(s).`);
}

main().catch((error) => {
  console.error("[generate-images] failed:", error);
  process.exit(1);
});
