"use client";

import { useState, useEffect, useCallback } from "react";
import {
  ArrowUp,
  AlertCircle,
  Phone,
  Sparkles,
  Check,
  RotateCcw,
  Lock,
} from "lucide-react";
import { DEMO_PHONE_NUMBER, getDemoHLRResult, type DemoHLRResult } from "@/lib/hlr-demo";

// TypeScript declarations for Turnstile
declare global {
  interface Window {
    turnstile: {
      render: (container: string, options: {
        sitekey: string;
        theme?: 'light' | 'dark' | 'auto';
        size?: 'normal' | 'compact';
        callback?: (token: string) => void;
        'expired-callback'?: () => void;
        'error-callback'?: () => void;
      }) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId?: string) => void;
    };
  }
}

type HLRResult = DemoHLRResult;

type Phase = "idle" | "thinking" | "done";

const THINKING_DURATION_MS = 7000;

const THINKING_STEPS = [
  "Memvalidasi format nomor",
  "Mendeteksi prefix operator",
  "Menghubungi database HLR",
  "Memetakan koordinat lokasi",
  "Mencari nama tag GetContact",
  "Menyusun hasil analisis",
];

const STEP_INTERVAL_MS = THINKING_DURATION_MS / THINKING_STEPS.length;

function useTypewriter(text: string, enabled: boolean, speed = 18) {
  const [output, setOutput] = useState("");

  useEffect(() => {
    if (!enabled) {
      setOutput("");
      return;
    }
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setOutput(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, enabled, speed]);

  return output;
}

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

function ThinkingSteps({ activeStep }: { activeStep: number }) {
  return (
    <ol className="mt-3 flex flex-col gap-2" aria-label="Proses analisis">
      {THINKING_STEPS.map((step, index) => {
        const isDone = index < activeStep;
        const isActive = index === activeStep;
        if (index > activeStep) return null;
        return (
          <li key={step} className="flex items-center gap-2.5 text-sm animate-fade-in">
            {isDone ? (
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-blue-500 text-primary-foreground">
                <Check className="h-3 w-3" aria-hidden="true" />
              </span>
            ) : (
              <span className="h-4 w-4 rounded-full border-2 border-blue-500 border-t-transparent animate-spin" aria-hidden="true" />
            )}
            <span className={isActive ? "text-foreground" : "text-muted-foreground"}>
              {step}
              {isActive && <span className="sr-only"> (sedang diproses)</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function BlurredValue({ value, mono }: { value: string; mono?: boolean }) {
  return (
    <>
      <span
        aria-hidden="true"
        className={`block truncate font-medium text-foreground blur-[5px] select-none pointer-events-none ${mono ? "font-mono text-sm" : ""}`}
      >
        {value}
      </span>
      <span className="sr-only">Disembunyikan</span>
    </>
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
              <th scope="col" className="w-[36%] border-b border-r border-border px-3 py-2.5 font-semibold text-foreground sm:w-[42%] sm:px-4 sm:py-3">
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
              <th scope="col" className="border-b border-border px-3 py-2.5 font-semibold text-foreground sm:px-4 sm:py-3">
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

function ResultDetails({ result }: { result: HLRResult }) {
  const rows: { label: string; short?: string; value: React.ReactNode; mono?: boolean }[] = [
    { label: "Nomor", value: result.number, mono: true },
    {
      label: "Status Nomor",
      short: "Status",
      value: (
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-green-500" aria-hidden="true" />
          {result.status}
        </span>
      ),
    },
    { label: "Provider", value: result.provider },
    { label: "Jenis Nomor", short: "Jenis", value: result.numberType },
    { label: "Negara", value: result.country },
    { label: "Kota", value: result.city },
    { label: "Latitude", short: "Lat", value: result.latitude, mono: true },
    { label: "Longitude", short: "Lng", value: result.longitude, mono: true },
  ];

  return (
    <div className="mt-4 flex flex-col gap-4 animate-fade-in">
      <ResultTable
        title="Informasi Nomor"
        shortTitle="Info"
        caption={`Informasi nomor ${result.number}`}
        valueHeading="Detail"
        icon={<Phone className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />}
      >
        {rows.map(({ label, short, value, mono }) => (
          <tr key={label} className="border-b border-border bg-card last:border-b-0">
            <th scope="row" className="border-r border-border px-3 py-2.5 align-top font-medium text-muted-foreground sm:px-4 sm:py-3">
              {short ? (
                <>
                  <span className="sm:hidden">{short}</span>
                  <span className="hidden sm:inline">{label}</span>
                </>
              ) : (
                label
              )}
            </th>
            <td className={`wrap-break-word px-3 py-2.5 text-foreground sm:px-4 sm:py-3 ${mono ? "font-mono text-[13px]" : ""}`}>
              {value}
            </td>
          </tr>
        ))}
      </ResultTable>

      <ResultTable
        title="Tag Contact"
        shortTitle="Contact"
        caption={`Tag contact nomor ${result.number}`}
        valueHeading="Nama"
        icon={<Lock className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />}
      >
        {result.getContactTags.map((tag, index) => (
          <tr key={tag} className="border-b border-border bg-card last:border-b-0">
            <th scope="row" className="border-r border-border px-3 py-2.5 font-medium text-muted-foreground sm:px-4 sm:py-3">
              # {index + 1}
            </th>
            <td className="px-3 py-2.5 sm:px-4 sm:py-3">
              <BlurredValue value={tag} />
            </td>
          </tr>
        ))}
      </ResultTable>

      <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
        <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        Semua nama tag contact diblur. Ini adalah data contoh, belum terhubung ke layanan HLR.
      </p>
    </div>
  );
}

export default function HLRLookup() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [submittedNumber, setSubmittedNumber] = useState("");
  const [result, setResult] = useState<HLRResult | null>(null);
  const [error, setError] = useState("");
  const [lookupError, setLookupError] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [activeStep, setActiveStep] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (phase !== "thinking") return;
    setActiveStep(0);
    const id = setInterval(() => {
      setActiveStep((s) => Math.min(s + 1, THINKING_STEPS.length - 1));
    }, STEP_INTERVAL_MS);
    return () => clearInterval(id);
  }, [phase]);

  const summary = result
    ? `Ditemukan data provider, jenis nomor, negara, kota, koordinat lokasi, dan nama tag contact untuk nomor ini.`
    : lookupError;
  const typedSummary = useTypewriter(summary, phase === "done");
  const isTypingDone = typedSummary.length >= summary.length;

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setPhoneNumber(e.target.value);
    setError("");
  }, []);

  const normalizePhoneNumber = useCallback((input: string): string => {
    let cleaned = input.replace(/[^\d+]/g, "");
    if (cleaned.startsWith("+")) cleaned = cleaned.substring(1);
    if (cleaned.startsWith("62")) cleaned = "0" + cleaned.substring(2);
    else if (cleaned.startsWith("8")) cleaned = "0" + cleaned;
    return cleaned;
  }, []);

  const validateInput = useCallback((input: string): { isValid: boolean; error?: string } => {
    if (!/^[\d\s+\-]+$/.test(input)) {
      return { isValid: false, error: "Hanya masukkan angka dengan format: 08xxxxxxxxx, 62xxxxxxxxx, atau +62xxxxxxxxx" };
    }
    const digitsOnly = input.replace(/[^\d]/g, "");
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      return { isValid: false, error: "Nomor telepon harus 10-15 digit" };
    }
    const cleaned = normalizePhoneNumber(input);
    if (!/^08\d{8,11}$/.test(cleaned)) {
      return { isValid: false, error: "Format nomor telepon tidak valid. Gunakan format: 08xxxxxxxxx, 62xxxxxxxxx, atau +62xxxxxxxxx" };
    }
    return { isValid: true };
  }, [normalizePhoneNumber]);

  const handleSearch = useCallback(async () => {
    setError("");

    if (!phoneNumber.trim()) {
      setError("Masukkan nomor telepon terlebih dahulu");
      return;
    }
    const validation = validateInput(phoneNumber);
    if (!validation.isValid) {
      setError(validation.error || "Format nomor telepon tidak valid");
      return;
    }

    const normalizedNumber = normalizePhoneNumber(phoneNumber);
    setSubmittedNumber(phoneNumber.trim());
    setResult(null);
    setLookupError("");
    setPhase("thinking");

    const nextResult: HLRResult | null = getDemoHLRResult(normalizedNumber);
    const nextError = nextResult
      ? ""
      : `Maaf, prefix operator untuk nomor ini tidak dikenali. Coba gunakan nomor contoh ${DEMO_PHONE_NUMBER}.`;

    await new Promise((r) => setTimeout(r, THINKING_DURATION_MS));

    setResult(nextResult);
    setLookupError(nextError);
    setPhase("done");
  }, [phoneNumber, normalizePhoneNumber, validateInput]);

  const handleReset = useCallback(() => {
    setPhase("idle");
    setResult(null);
    setLookupError("");
    setSubmittedNumber("");
    setPhoneNumber("");
    setActiveStep(0);
    requestAnimationFrame(() => document.getElementById("hlr-phone-input")?.focus());
  }, []);

  const handleSubmit = useCallback((e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (phase === "thinking") return;
    handleSearch();
  }, [handleSearch, phase]);

  if (!isMounted) {
    return (
      <div className="w-full" aria-hidden="true">
        <div className="h-33 rounded-3xl border bg-background/80 animate-pulse" />
      </div>
    );
  }

  const isThinking = phase === "thinking";
  const canSubmit = phoneNumber.trim().length > 0 && !isThinking;

  return (
    <div className="w-full text-left">
      <h2 className="sr-only">Form Pencarian Nomor HLR</h2>

      <form
        id="hlr-tracker"
        onSubmit={handleSubmit}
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
          placeholder={`Ketik nomor HP, contoh: ${DEMO_PHONE_NUMBER}`}
          value={phoneNumber}
          onChange={handleChange}
          disabled={isThinking}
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
              <Sparkles className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              HLR Lookup
            </span>
          </div>

          <button
            type="submit"
            disabled={!canSubmit}
            aria-label={isThinking ? "Sedang menganalisis" : "Cari nomor"}
            className="inline-flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-blue-500 text-primary-foreground shadow-sm transition-all hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 disabled:bg-muted disabled:text-muted-foreground disabled:shadow-none disabled:cursor-not-allowed"
          >
            {isThinking ? (
              <span className="h-3.5 w-3.5 rounded-sm bg-current" aria-hidden="true" />
            ) : (
              <ArrowUp className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </form>

      {error && (
        <div id="hlr-error" role="alert" className="mt-4 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 dark:border-red-900 dark:bg-red-900/20">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" aria-hidden="true" />
          <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
        </div>
      )}

      {phase !== "idle" && (
        <section aria-label="Hasil analisis nomor" aria-live="polite" className="mt-6 flex flex-col gap-5">
          <div className="flex justify-end animate-fade-in">
            <p className="max-w-[80%] rounded-3xl rounded-br-lg bg-muted px-4 py-2.5 text-sm text-foreground">
              Cek lokasi nomor <span className="font-mono font-medium">{submittedNumber}</span>
            </p>
          </div>

          <div className="flex items-start gap-3 animate-fade-in">
            <AssistantAvatar pulsing={isThinking} />
            <div className="min-w-0 flex-1 pt-1">
              <p className="text-sm font-medium text-foreground">
                {isThinking ? "Sedang menganalisis..." : "Analisis selesai"}
              </p>

              {isThinking && <ThinkingSteps activeStep={activeStep} />}

              {phase === "done" && (
                <>
                  <p className={`mt-2 text-sm leading-relaxed ${lookupError ? "text-red-700 dark:text-red-300" : "text-foreground/90"}`}>
                    {typedSummary}
                    {!isTypingDone && (
                      <span className="ml-0.5 inline-block h-4 w-1.5 translate-y-0.5 bg-blue-500 animate-pulse" aria-hidden="true" />
                    )}
                  </p>

                  {result && isTypingDone && <ResultDetails result={result} />}

                  {isTypingDone && (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-foreground/80 transition-colors hover:bg-muted animate-fade-in"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Cek nomor lain
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
