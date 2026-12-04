import React from "react";

export function formatMetric(value?: number | null, abbreviate = true, locale = "id-ID"): string {
  if (value === undefined || value === null) return "-";
  if (!abbreviate) return new Intl.NumberFormat(locale).format(value);

  const abs = Math.abs(value);
  const sign = value < 0 ? "-" : "";
  const formatValue = (unit: number, suffix: string) => {
    const rounded = Math.round((abs / unit) * 10) / 10;
    const showDecimal = Math.abs(rounded - Math.round(rounded)) > 0;
    return `${sign}${rounded.toFixed(showDecimal ? 1 : 0)} ${suffix}`;
  };

  if (abs >= 1_000_000_000) return formatValue(1_000_000_000, locale === "id-ID" ? "M" : "B");
  if (abs >= 1_000_000) return formatValue(1_000_000, locale === "id-ID" ? "JT" : "M");
  if (abs >= 1_000) return formatValue(1_000, locale === "id-ID" ? "RB" : "K");
  return new Intl.NumberFormat(locale).format(value);
}

const defaultFallback =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%23999' d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'/%3E%3C/svg%3E";

export function makeProfileImage(
  src?: string | null,
  alt?: string | null,
  sizePx = 56,
  withRing = false,
  ringColor = "rgba(59,130,246,0.25)",
) {
  const style: React.CSSProperties = { width: sizePx, height: sizePx };
  const profileClassName =
    "inline-flex items-center justify-center rounded-full overflow-hidden bg-muted/50 " +
    (withRing ? "shadow-[0_0_0_2px_" + ringColor + "]" : "");

  const cleanSrc = typeof src === "string" ? src.trim() : "";
  const cleanAlt = typeof alt === "string" ? alt.trim() : "";

  if (!cleanSrc) {
    return (
      <div className={profileClassName} style={style}>
        <span className="text-xs" aria-hidden="true">?</span>
      </div>
    );
  }
  // Normalize relative local paths to start with `/` so browser resolves from site root
  let resolvedSrc = cleanSrc;
  try {
    const s = cleanSrc;
    if (!/^https?:\/\//i.test(s) && !s.startsWith("/") && !s.startsWith("data:")) {
      resolvedSrc = "/" + s.replace(/^\/+/, "");
    }
  } catch {}

  // ensure images do not get extra bottom margin from global prose styles
  const imgStyle: React.CSSProperties = { marginBottom: 0 };

  return (
    <div className={profileClassName} style={{ ...style, marginBottom: 0 }}>
      <img
        src={resolvedSrc}
        alt={cleanAlt || "Foto profil"}
        loading="lazy"
        width={sizePx}
        height={sizePx}
        className="block w-full h-full object-cover"
        style={imgStyle}
        onError={(e) => {
          const target = e.currentTarget as HTMLImageElement;
          if (target.src !== defaultFallback) target.src = defaultFallback;
        }}
      />
    </div>
  );
}
