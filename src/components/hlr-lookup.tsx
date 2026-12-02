"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  AlertCircle,
  Phone,
  Sparkles,
  RotateCcw,
  MapPin,
  Loader2,
  Clock,
} from "lucide-react";
import HlrMap from "@/components/hlr-map";
import {
  hasCoordinates,
  hlrErrorMessage,
  hlrMapMark,
  hlrOperatorName,
  hlrPlaceName,
  isHlrNotFound,
  normalizeOperatorName,
  normalizeSimCard,
  validatePhoneNumber,
  type GeoResponse,
  type GeoResult,
  type HlrData,
  type HlrResponse,
} from "@/lib/hlr";

type Phase = "idle" | "loading" | "done";

const EXAMPLE_PHONE = "081234567890";
const COOLDOWN_SECONDS = 3;
const RATE_LIMIT_FALLBACK_SECONDS = 30;

function AssistantAvatar({ pulsing }: { pulsing?: boolean }) {
  return (
    <div
      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-500 text-primary-foreground ${pulsing ? "animate-pulse" : ""}`}
      aria-hidden="true"
    >
      <Sparkles className="h-4 w-4" />
    </div>
  );
}

function ResultTable({
  title,
  shortTitle,
  caption,
  valueHeading,
  icon,
  children,
}: {
  title: string;
  shortTitle?: string;
  caption: string;
  valueHeading: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full table-fixed border-collapse bg-card text-left text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead className="bg-muted">
            <tr>
              <th
                scope="col"
                className="w-[36%] border-b border-r border-border px-3 py-2.5 font-semibold text-foreground sm:w-[42%] sm:px-4 sm:py-3"
              >
                <span className="flex items-center gap-2">
                  {icon}
                  {shortTitle ? (
                    <>
                      <span className="sm:hidden">{shortTitle}</span>
                      <span className="hidden sm:inline">{title}</span>
                    </>
                  ) : (
                    title
                  )}
                </span>
              </th>
              <th
                scope="col"
                className="border-b border-border px-3 py-2.5 font-semibold text-foreground sm:px-4 sm:py-3"
              >
                {valueHeading}
              </th>
            </tr>
          </thead>
          <tbody className="bg-card">{children}</tbody>
        </table>
      </div>
    </div>
  );
}

function ResultDetails({ data, geoProvince }: { data: HlrData; geoProvince?: string | null }) {
  const city = hlrPlaceName(data.location, data.country) ?? hlrPlaceName(data.hlr, data.country);
  const hlr = hlrPlaceName(data.hlr, data.country);
  const province = data.province?.trim() || geoProvince?.trim() || null;

  const rows: { label: string; short?: string; value: React.ReactNode; mono?: boolean }[] = [
    { label: "Nomor", value: data.phone, mono: true },
    { label: "Operator", value: hlrOperatorName(data) ?? "—" },
    { label: "Operator Asli", short: "Asli", value: normalizeOperatorName(data.original_operator) ?? "—" },
    { label: "HLR", value: hlr ?? "—" },
    { label: "Kota/Kabupaten", short: "Kota", value: city ?? "—" },
    { label: "Provinsi", value: province ?? "—" },
    { label: "Negara", value: data.country ?? "—" },
    { label: "Jenis Jaringan", short: "Jaringan", value: data.network_type ?? "—" },
    { label: "SIM Card", short: "SIM", value: normalizeSimCard(data.sim_card) ?? "—" },
    {
      label: "Ported",
      value: data.ported === null || data.ported === undefined ? "—" : data.ported ? "Ya" : "Tidak",
    },
  ];

  return (
    <div className="mt-4 flex flex-col gap-4 animate-fade-in">
      <ResultTable
        title="Informasi Nomor"
        shortTitle="Info"
        caption={`Informasi nomor ${data.phone}`}
        valueHeading="Detail"
        icon={<Phone className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />}
      >
        {rows.map(({ label, short, value, mono }) => (
          <tr key={label} className="border-b border-border bg-card last:border-b-0">
            <th
              scope="row"
              className="border-r border-border px-3 py-2.5 align-top font-medium text-muted-foreground sm:px-4 sm:py-3"
            >
              {short ? (
                <>
                  <span className="sm:hidden">{short}</span>
                  <span className="hidden sm:inline">{label}</span>
                </>
              ) : (
                label
              )}
            </th>
            <td
              className={`wrap-break-word px-3 py-2.5 text-foreground sm:px-4 sm:py-3 ${mono ? "font-mono text-[13px]" : ""}`}
            >
              {value}
            </td>
          </tr>
        ))}
      </ResultTable>
    </div>
  );
}

function analysisSentence(data: HlrData, geoProvince?: string | null): string {
  const operator = hlrOperatorName(data);
  const area = hlrPlaceName(data.location, data.country) ?? hlrPlaceName(data.hlr, data.country);
  const province = data.province?.trim() || geoProvince?.trim() || null;
  let sentence = operator
    ? `Berdasarkan analisis data HLR, nomor ini terdaftar pada operator ${operator}`
    : "Berdasarkan analisis data HLR, operator nomor ini tidak dapat diidentifikasi";
  if (area) sentence += ` dengan perkiraan area ${area}`;
  if (province && province.toLowerCase() !== area?.toLowerCase()) sentence += `, ${province}`;
  return `${sentence}.`;
}

function tooltipLines(data: HlrData): string[] {
  const operator = hlrOperatorName(data) ?? "—";
  if (hlrMapMark(data) === "📍") {
    return [`Operator: ${operator}`, `HLR: ${data.hlr ?? data.location ?? "—"}`];
  }
  return [
    `Operator: ${operator}`,
    `Lokasi: ${data.location ?? data.hlr ?? "—"}`,
    `Provinsi: ${data.province ?? "—"}`,
    `SIM card: ${data.sim_card ?? "—"}`,
  ];
}

function LocationSection({ data, geo }: { data: HlrData; geo: GeoResult | null }) {
  const mark = hlrMapMark(data);
  const coords = hasCoordinates(data)
    ? { latitude: data.latitude, longitude: data.longitude, estimated: false }
    : geo
      ? { latitude: geo.latitude, longitude: geo.longitude, estimated: true }
      : null;

  if (coords) {
    return (
      <div className="mt-4 flex flex-col gap-2 animate-fade-in">
        <h3 className="flex items-center gap-2 text-sm font-medium text-foreground">
          <MapPin className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
          Lokasi di peta
        </h3>
        <HlrMap
          latitude={coords.latitude}
          longitude={coords.longitude}
          mapMark={mark}
          title={data.phone}
          lines={tooltipLines(data)}
        />
        <p className="text-xs text-muted-foreground">
          Koordinat {coords.latitude}, {coords.longitude} ·{" "}
          {coords.estimated
            ? "Perkiraan lokasi berdasarkan nama kota/kabupaten, bukan posisi GPS real-time."
            : "Perkiraan lokasi area HLR, bukan posisi GPS real-time."}
        </p>
      </div>
    );
  }

  return (
    <div className="mt-4 flex items-start gap-3 rounded-2xl border border-border bg-muted/40 p-4 animate-fade-in">
      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
      <p className="text-sm text-muted-foreground">
        Koordinat tidak tersedia untuk hasil ini, jadi marker peta tidak ditampilkan.
      </p>
    </div>
  );
}

export default function HLRLookup() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [submittedNumber, setSubmittedNumber] = useState("");
  const [data, setData] = useState<HlrData | null>(null);
  const [geo, setGeo] = useState<GeoResult | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [error, setError] = useState("");
  const [lookupError, setLookupError] = useState("");
  const [cooldown, setCooldown] = useState(0);
  const [isMounted, setIsMounted] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    setIsMounted(true);
    return () => abortRef.current?.abort();
  }, []);

  useEffect(() => {
    if (cooldown <= 0) return;
    const id = window.setTimeout(() => setCooldown((value) => value - 1), 1000);
    return () => window.clearTimeout(id);
  }, [cooldown]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setPhoneNumber(e.target.value);
    setError("");
  }, []);

  const handleSearch = useCallback(async () => {
    setError("");

    if (!phoneNumber.trim()) {
      setError("Masukkan nomor telepon terlebih dahulu");
      return;
    }
    const validation = validatePhoneNumber(phoneNumber.trim());
    if (validation) {
      setError(validation);
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setSubmittedNumber(phoneNumber.trim());
    setData(null);
    setGeo(null);
    setLookupError("");
    setPhase("loading");

    try {
      const response = await fetch(`/api/hlr?phone=${encodeURIComponent(phoneNumber.trim())}`, {
        signal: controller.signal,
        headers: { Accept: "application/json" },
      });

      let payload: HlrResponse | null = null;
      try {
        payload = (await response.json()) as HlrResponse;
      } catch {
        payload = null;
      }

      if (payload?.success) {
        const result = payload.data;
        setData(result);

        const place =
          hlrPlaceName(result.location, result.country) ??
          hlrPlaceName(result.hlr, result.country);
        if ((!hasCoordinates(result) || !result.province?.trim()) && place) {
          fetch(`/api/geo?q=${encodeURIComponent(place)}`, {
            signal: controller.signal,
            headers: { Accept: "application/json" },
          })
            .then((res) => res.json() as Promise<GeoResponse>)
            .then((geoPayload) => {
              if (geoPayload.success) setGeo(geoPayload.data);
            })
            .catch(() => {});
        }
      } else {
        const code = payload && !payload.success ? payload.error?.code : undefined;
        let message = hlrErrorMessage(code);

        if (code === "RATE_LIMITED") {
          const retryAfter = Number(response.headers.get("retry-after"));
          const wait =
            Number.isFinite(retryAfter) && retryAfter > 0
              ? retryAfter
              : RATE_LIMIT_FALLBACK_SECONDS;
          setCooldown(wait);
          message = `${message} Coba lagi dalam ${wait} detik.`;
        }

        setLookupError(message);
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      setLookupError("Tidak dapat menghubungi server. Periksa koneksi lalu coba lagi.");
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
        setPhase("done");
        setCooldown((value) => Math.max(value, COOLDOWN_SECONDS));
      }
    }
  }, [phoneNumber]);

  const handleReset = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setPhase("idle");
    setData(null);
    setGeo(null);
    setLookupError("");
    setSubmittedNumber("");
    setPhoneNumber("");
    setCooldown(0);
    requestAnimationFrame(() => document.getElementById("hlr-phone-input")?.focus());
  }, []);

  const handleSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (phase === "loading" || cooldown > 0) return;
      void handleSearch();
    },
    [handleSearch, phase, cooldown],
  );

  if (!isMounted) {
    return (
      <div className="w-full" aria-hidden="true">
        <div className="h-33 rounded-3xl border bg-background/80 animate-pulse" />
      </div>
    );
  }

  const isLoading = phase === "loading";
  const canSubmit = phoneNumber.trim().length > 0 && !isLoading && cooldown === 0;
  const notFound = data !== null && isHlrNotFound(data);

  return (
    <div className="w-full text-left">
      <h2 className="sr-only">Form Pencarian Nomor HLR</h2>

      <form
        id="hlr-tracker"
        onSubmit={handleSubmit}
        aria-busy={isLoading}
        className="scroll-mt-32 rounded-3xl border border-border bg-background p-3 sm:p-4 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.18)] transition-all duration-200 focus-within:border-neutral-400 focus-within:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.25)] dark:border-neutral-600 dark:bg-neutral-900 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_8px_30px_-12px_rgba(217,119,87,0.25)] dark:focus-within:border-blue-700 dark:focus-within:shadow-[0_10px_40px_-10px_rgba(217,119,87,0.35)]"
      >
        <label htmlFor="hlr-phone-input" className="sr-only">
          Masukkan nomor HP untuk cek lokasi HLR
        </label>
        <input
          id="hlr-phone-input"
          type="tel"
          inputMode="tel"
          autoComplete="off"
          placeholder={`Ketik nomor HP, contoh: ${EXAMPLE_PHONE}`}
          value={phoneNumber}
          onChange={handleChange}
          disabled={isLoading}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "hlr-error" : undefined}
          className="w-full bg-transparent px-2 pt-1 pb-3 text-base sm:text-lg text-foreground placeholder:text-muted-foreground outline-none disabled:cursor-not-allowed disabled:opacity-60"
        />

        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-3 py-1.5 text-xs sm:text-sm font-medium text-foreground/80">
              <Phone className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              Indonesia +62
            </span>
            <span className="hidden xs:inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-3 py-1.5 text-xs sm:text-sm text-muted-foreground">
              <Sparkles
                className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400"
                aria-hidden="true"
              />
              HLR Lookup
            </span>
            {cooldown > 0 && (
              <span
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-3 py-1.5 text-xs sm:text-sm text-muted-foreground"
                aria-live="polite"
              >
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                Tunggu {cooldown}s
              </span>
            )}
          </div>

          <button
            type="submit"
            disabled={!canSubmit}
            aria-label={isLoading ? "Sedang menganalisis" : "Cari nomor"}
            className="inline-flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-blue-500 text-primary-foreground shadow-sm transition-all hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 disabled:bg-muted disabled:text-muted-foreground disabled:shadow-none disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
            ) : (
              <ArrowUp className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </form>

      {error && (
        <div
          id="hlr-error"
          role="alert"
          className="mt-4 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 dark:border-red-900 dark:bg-red-900/20"
        >
          <AlertCircle
            className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400"
            aria-hidden="true"
          />
          <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
        </div>
      )}

      {phase !== "idle" && (
        <section
          aria-label="Hasil pengecekan nomor"
          aria-live="polite"
          className="mt-6 flex flex-col gap-5"
        >
          <div className="flex justify-end animate-fade-in">
            <p className="max-w-[80%] rounded-3xl rounded-br-lg bg-muted px-4 py-2.5 text-sm text-foreground">
              Cek lokasi nomor <span className="font-mono font-medium">{submittedNumber}</span>
            </p>
          </div>

          <div className="flex items-start gap-3 animate-fade-in">
            <AssistantAvatar pulsing={isLoading} />
            <div className="min-w-0 flex-1 pt-1">
              <p className="text-sm font-medium text-foreground">
                {isLoading ? "Menghubungi sumber HLR..." : "Hasil analisis"}
              </p>

              {isLoading && (
                <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Lookup pertama bisa beberapa detik karena cache miss.
                </p>
              )}

              {phase === "done" && lookupError && (
                <div className="mt-3 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 dark:border-red-900 dark:bg-red-900/20">
                  <AlertCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400"
                    aria-hidden="true"
                  />
                  <p className="text-sm text-red-700 dark:text-red-300">{lookupError}</p>
                </div>
              )}

              {phase === "done" && !lookupError && notFound && (
                <div className="mt-3 flex items-start gap-3 rounded-2xl border border-border bg-muted/40 p-4">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <p className="text-sm text-foreground">Nomor tidak ditemukan di sumber.</p>
                </div>
              )}

              {phase === "done" && !lookupError && data && !notFound && (
                <>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                    {analysisSentence(data, geo?.province)}
                  </p>

                  <ResultDetails data={data} geoProvince={geo?.province} />
                  <LocationSection data={data} geo={geo} />
                </>
              )}

              {phase === "done" && !lookupError && !data && (
                <p className="mt-2 text-sm text-muted-foreground">
                  Tidak ada data untuk nomor ini.
                </p>
              )}

              {phase === "done" && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-foreground/80 transition-colors hover:bg-muted animate-fade-in"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Cek nomor lain
                </button>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
