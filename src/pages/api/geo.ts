import type { APIRoute } from "astro";
import type { GeoResult } from "@/lib/hlr";

// Geocoding fallback untuk hasil HLR yang tidak membawa koordinat/provinsi.
// Memakai Nominatim (OpenStreetMap) — gratis tanpa API key, tapi dibatasi
// ~1 request/detik, jadi hasil di-cache di memori instance.
export const prerender = false;

const NOMINATIM_URL = "https://nominatim.openstreetmap.org/search";
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;
const MIN_INTERVAL_MS = 1100;

interface NominatimAddress {
  state?: string;
  county?: string;
  city?: string;
  town?: string;
  municipality?: string;
  village?: string;
}

interface NominatimResult {
  lat: string;
  lon: string;
  address?: NominatimAddress;
}

const cache = new Map<string, { expires: number; value: GeoResult | null }>();
let lastRequestAt = 0;

function json(body: unknown, status: number) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

async function throttledFetch(url: string): Promise<Response> {
  const wait = MIN_INTERVAL_MS - (Date.now() - lastRequestAt);
  if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));
  lastRequestAt = Date.now();
  return fetch(url, {
    headers: { "User-Agent": "alatlacak.com HLR lookup (https://www.alatlacak.com)", Accept: "application/json" },
    signal: AbortSignal.timeout(10_000),
  });
}

export const GET: APIRoute = async ({ url }) => {
  const q = (url.searchParams.get("q") ?? "").trim();
  if (!q || q.length > 120) {
    return json({ success: false, error: { code: "INVALID_QUERY" } }, 400);
  }

  const key = q.toLowerCase();
  const cached = cache.get(key);
  if (cached && cached.expires > Date.now()) {
    return cached.value
      ? json({ success: true, data: cached.value }, 200)
      : json({ success: false, error: { code: "NOT_FOUND" } }, 404);
  }

  const params = new URLSearchParams({
    q: `${q}, Indonesia`,
    format: "json",
    countrycodes: "id",
    limit: "1",
    addressdetails: "1",
  });

  let result: GeoResult | null = null;
  try {
    const upstream = await throttledFetch(`${NOMINATIM_URL}?${params.toString()}`);
    if (upstream.ok) {
      const list = (await upstream.json()) as NominatimResult[];
      const first = list[0];
      const lat = Number(first?.lat);
      const lon = Number(first?.lon);
      if (first && Number.isFinite(lat) && Number.isFinite(lon)) {
        const address = first.address ?? {};
        result = {
          latitude: lat,
          longitude: lon,
          province: address.state?.trim() || null,
          city:
            address.county?.trim() ||
            address.city?.trim() ||
            address.town?.trim() ||
            address.municipality?.trim() ||
            address.village?.trim() ||
            null,
        };
      }
    }
  } catch {
    // jatuh ke NOT_FOUND di bawah
  }

  cache.set(key, { expires: Date.now() + CACHE_TTL_MS, value: result });

  if (!result) {
    return json({ success: false, error: { code: "NOT_FOUND" } }, 404);
  }
  return json({ success: true, data: result }, 200);
};
