import { createFileRoute } from "@tanstack/react-router";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Social preview image (SVG) generated from a blog URL or title.
export const Route = createFileRoute("/api/og")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const sp = new URL(request.url).searchParams;
        const url = sp.get("url") || "";
        let title = sp.get("title") || "AlatLacak.com";
        if (url.startsWith("/blog/")) {
          const slug = (url.split("/blog/")[1] ?? "").replace(/\/en$/, "");
          title = slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
        }
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b82f6"/><stop offset="1" stop-color="#1d4ed8"/></linearGradient></defs>
<rect width="1200" height="630" fill="url(#g)"/>
<foreignObject x="60" y="120" width="1080" height="320"><div xmlns="http://www.w3.org/1999/xhtml" style="font:bold 64px system-ui,sans-serif;color:#fff;text-align:center">${esc(title)}</div></foreignObject>
<text x="600" y="520" text-anchor="middle" font-family="system-ui,sans-serif" font-size="26" fill="#fff" opacity="0.9">alatlacak.com — cek HLR lookup Indonesia</text></svg>`;
        return new Response(svg, { headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=86400" } });
      },
    },
  },
});
