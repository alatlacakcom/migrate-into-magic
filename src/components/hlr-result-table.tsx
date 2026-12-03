"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  Database,
  WandSparkles,
  MapPin,
  Phone,
  PhoneOff,
  CircleSlash,
} from "lucide-react";
import {
  hlrMapMark,
  hlrOperatorName,
  hlrPlaceName,
  isHlrNotFound,
  normalizeSimCard,
  type HlrData,
} from "@/lib/hlr";

interface SourceBadge {
  label: string;
  icon: typeof MapPin;
  className: string;
}

function sourceBadge(data: HlrData): SourceBadge {
  const source = data.source?.trim().toLowerCase();
  if (source === "ceebydith") {
    return {
      label: "Live Prefix",
      icon: WandSparkles,
      className: "border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300",
    };
  }
  if (source === "manual" || source === "prefix") {
    return {
      label: "PREFIX",
      icon: WandSparkles,
      className: "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300",
    };
  }
  if (source === "none") {
    return {
      label: "Tidak ditemukan",
      icon: PhoneOff,
      className: "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-500/30 dark:bg-slate-500/10 dark:text-slate-300",
    };
  }
  const mark = hlrMapMark(data);
  if (mark === "📍") {
    return {
      label: "Live Prefix",
      icon: WandSparkles,
      className: "border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300",
    };
  }
  if (mark === "🗺️") {
    return {
      label: "Database",
      icon: Database,
      className: "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300",
    };
  }
  return {
    label: "Data HLR",
    icon: CircleSlash,
    className: "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-500/30 dark:bg-slate-500/10 dark:text-slate-300",
  };
}

const OPERATOR_CHIP: [RegExp, string][] = [
  [/telkomsel/i, "border-red-200 bg-red-50 text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"],
  [/indosat/i, "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300"],
  [/\bxl\b/i, "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300"],
  [/\btri\b/i, "border-fuchsia-200 bg-fuchsia-50 text-fuchsia-700 dark:border-fuchsia-500/30 dark:bg-fuchsia-500/10 dark:text-fuchsia-300"],
  [/smartfren/i, "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300"],
  [/axis/i, "border-yellow-200 bg-yellow-50 text-yellow-800 dark:border-yellow-500/30 dark:bg-yellow-500/10 dark:text-yellow-300"],
  [/by\.?u/i, "border-teal-200 bg-teal-50 text-teal-700 dark:border-teal-500/30 dark:bg-teal-500/10 dark:text-teal-300"],
];

function operatorChipClass(operator: string | null): string {
  const base = "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold";
  if (!operator) return `${base} border-border bg-muted/60 text-muted-foreground`;
  for (const [pattern, classes] of OPERATOR_CHIP) {
    if (pattern.test(operator)) return `${base} ${classes}`;
  }
  return `${base} border-border bg-muted/60 text-foreground/80`;
}

function CopyPhone({ phone }: { phone: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(phone);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard tidak tersedia — biarkan user menyeleksi manual
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Nomor disalin" : "Salin nomor"}
      className="group inline-flex items-center gap-1.5 font-mono text-[13px] text-foreground transition-colors hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 rounded"
    >
      {phone}
      {copied ? (
        <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
      )}
    </button>
  );
}

function StatusValue({ status }: { status: boolean | null | undefined }) {
  if (status === null || status === undefined) {
    return <span className="text-muted-foreground">—</span>;
  }
  return (
    <span className="inline-flex items-center gap-2">
      <span
        className={`h-2 w-2 rounded-full ${status ? "bg-emerald-500" : "bg-slate-400"}`}
        aria-hidden="true"
      />
      <span className={status ? "text-emerald-700 dark:text-emerald-400" : "text-muted-foreground"}>
        {status ? "Aktif" : "Tidak Aktif"}
      </span>
    </span>
  );
}

interface Row {
  label: string;
  short?: string;
  value: React.ReactNode;
}

export default function HlrResultTable({
  data,
  geoProvince,
  loading,
}: {
  data: HlrData | null;
  geoProvince?: string | null;
  loading?: boolean;
}) {
  const badge = data ? sourceBadge(data) : null;
  const BadgeIcon = badge?.icon ?? CircleSlash;

  let rows: Row[] = [];
  if (data && !isHlrNotFound(data)) {
    const operator = hlrOperatorName(data);
    const city =
      hlrPlaceName(data.location, data.country) ?? hlrPlaceName(data.hlr, data.country);
    const province = data.province?.trim() || geoProvince?.trim() || null;
    const mark = hlrMapMark(data);
    const markLabel = mark === "📍" ? "data live" : mark === "🗺️" ? "database" : null;
    const simCard = normalizeSimCard(data.sim_card);
    const simType = data.sim_type?.trim() || null;

    const operatorValue = operator ? (
      <span className={operatorChipClass(operator)}>{operator}</span>
    ) : (
      <span className="text-muted-foreground">—</span>
    );

    const cityValue = city ? (
      <span className="inline-flex items-center gap-1.5">
        {city}
        {mark && (
          <span aria-hidden="true" title={markLabel ?? undefined}>
            {mark}
          </span>
        )}
        {markLabel && <span className="sr-only">({markLabel})</span>}
      </span>
    ) : (
      <span className="text-muted-foreground">—</span>
    );

    const simValue = simCard ? (
      <span className="inline-flex flex-col">
        <span>{simCard}</span>
        {simType && <span className="text-xs text-muted-foreground">{simType}</span>}
      </span>
    ) : (
      <span className="text-muted-foreground">—</span>
    );

    rows = [
      { label: "Nomor", value: <CopyPhone phone={data.phone} /> },
      { label: "Operator", short: "Op", value: operatorValue },
      { label: "Status", value: <StatusValue status={data.number_status} /> },
      { label: "Kab/Kota", short: "Kota", value: cityValue },
      ...(province ? [{ label: "Provinsi", short: "Prov", value: province } satisfies Row] : []),
      { label: "Negara", value: data.country ?? "Indonesia" },
      { label: "SIM Card", short: "SIM", value: simValue },
    ];
  }

  const notFound = !loading && (!data || isHlrNotFound(data));

  return (
    <div className="mt-4 animate-fade-in overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b border-border bg-muted px-4 py-2.5 sm:px-5">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Phone className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          Informasi Nomor
        </h3>
        {badge && (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${badge.className}`}
          >
            <BadgeIcon className="h-3.5 w-3.5" aria-hidden="true" />
            {badge.label}
          </span>
        )}
      </div>

      {loading ? (
        <div className="flex flex-col gap-3 px-4 py-4 sm:px-5" aria-hidden="true">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="flex items-center justify-between gap-4">
              <div className="h-3.5 w-20 animate-pulse rounded bg-muted" />
              <div className="h-3.5 flex-1 animate-pulse rounded bg-muted" />
            </div>
          ))}
        </div>
      ) : notFound ? (
        <div className="flex items-start gap-3 px-4 py-5 sm:px-5">
          <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
          <p className="text-sm text-foreground">Nomor tidak ditemukan di sumber.</p>
        </div>
      ) : (
        <table className="w-full border-collapse bg-card text-left text-sm">
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-border last:border-b-0">
                <th
                  scope="row"
                  className="w-[38%] border-r border-border px-4 py-2.5 align-top font-medium text-muted-foreground sm:w-[34%] sm:py-3"
                >
                  {row.short ? (
                    <>
                      <span className="sm:hidden">{row.short}</span>
                      <span className="hidden sm:inline">{row.label}</span>
                    </>
                  ) : (
                    row.label
                  )}
                </th>
                <td className="wrap-break-word px-4 py-2.5 text-foreground sm:py-3">
                  {row.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
