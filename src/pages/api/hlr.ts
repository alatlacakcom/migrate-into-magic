import type { APIRoute } from "astro";

// Endpoint ini dirender di server (Vercel Function saat build), bukan di browser,
// sehingga HLR_API_KEY tidak pernah ikut ke bundle frontend.
export const prerender = false;

const DEFAULT_API_BASE = "https://api.alatlacak.com/v1";

function json(body: unknown, status: number, extraHeaders: Record<string, string> = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...extraHeaders,
    },
  });
}

function failure(code: string, message: string, status: number) {
  return json({ success: false, error: { code, message } }, status);
}

export const GET: APIRoute = async ({ url }) => {
  const phone = (url.searchParams.get("phone") ?? "").trim();
  if (!phone) {
    return failure("MISSING_PHONE", "Parameter phone wajib diisi.", 400);
  }

  const apiKey = process.env.HLR_API_KEY ?? import.meta.env.HLR_API_KEY;
  if (!apiKey) {
    return failure("UNAUTHORIZED", "HLR_API_KEY belum dikonfigurasi di server.", 500);
  }

  const apiBase = (process.env.HLR_API_BASE ?? DEFAULT_API_BASE).replace(/\/+$/, "");

  let upstream: Response;
  try {
    upstream = await fetch(`${apiBase}/hlr?phone=${encodeURIComponent(phone)}`, {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        Accept: "application/json",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(20_000),
    });
  } catch (error) {
    if (error instanceof Error && error.name === "TimeoutError") {
      return failure("BROWSER_TIMEOUT", "Permintaan ke sumber HLR melebihi batas waktu.", 504);
    }
    return failure("SOURCE_UNAVAILABLE", "Sumber HLR tidak dapat dihubungi.", 502);
  }

  const text = await upstream.text();
  try {
    JSON.parse(text);
  } catch {
    return failure("PARSE_ERROR", "Respons sumber HLR tidak valid.", 502);
  }

  const extraHeaders: Record<string, string> = {};
  const retryAfter = upstream.headers.get("retry-after");
  if (retryAfter) extraHeaders["retry-after"] = retryAfter;

  return new Response(text, {
    status: upstream.status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...extraHeaders,
    },
  });
};
