// Server-only HLR prefix lookup, ported from the original /api/hlr/lookup handler.
const OPERATOR_TABLES = ["telkomsel", "indosat", "xl", "tri", "axis", "smartfren"] as const;
const PREFIX_LENGTHS = [4, 5, 6, 7, 8];
const ALLOWED_ORIGINS = ["https://www.alatlacak.com", "https://alatlacak.com", "https://alatlacak.vercel.app"];

export function normalizeMSISDN(msisdn: string): string {
  const digits = (msisdn || "").replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("62")) return "0" + digits.substring(2);
  if (digits.startsWith("0")) return digits;
  if (digits.length >= 9) return "0" + digits;
  return digits;
}

function toPrefixString(value: unknown): string {
  let s = String(value).trim();
  if (/^[0-9]+\.0+$/.test(s)) s = s.split(".")[0] ?? s;
  return s.replace(/[^0-9]/g, "");
}

export function corsHeaders(request: Request): Record<string, string> {
  const origin = request.headers.get("origin") || "";
  const allowed = ALLOWED_ORIGINS.includes(origin) || origin.endsWith(".lovable.app") || origin.startsWith("http://localhost");
  return {
    "Access-Control-Allow-Origin": allowed ? origin : "null",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-CSRF-Token, X-Session-Token, X-Requested-With, X-API-Key",
    Vary: "Origin",
  };
}

export function json(request: Request, status: number, body: unknown, extra: Record<string, string> = {}) {
  return Response.json(body, { status, headers: { ...corsHeaders(request), ...extra } });
}

export function verifyApiKey(request: Request): boolean {
  const expected = process.env.API_SECRET_KEY;
  const provided = request.headers.get("x-api-key");
  return !!expected && !!provided && provided === expected;
}

export function isBlockedAgent(request: Request): boolean {
  const ua = request.headers.get("user-agent")?.toLowerCase() || "";
  return ["curl", "wget", "python", "scrapy", "bot"].some((a) => ua.includes(a));
}

function clientIp(request: Request): string {
  return (
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

async function admin() {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin;
}

export async function checkRateLimit(request: Request, maxRequests = 10, windowMs = 60_000) {
  try {
    const db = await admin();
    const { data, error } = await db.rpc("hlr_check_rate_limit", { _ip: clientIp(request), _window_ms: windowMs, _max: maxRequests });
    if (error) throw error;
    const count = Number(data ?? 0);
    const resetTime = Math.ceil(Date.now() / windowMs) * windowMs;
    return { allowed: count <= maxRequests, remaining: Math.max(0, maxRequests - count), resetTime };
  } catch (e) {
    console.error("Rate limit check failed:", e);
    return { allowed: true, remaining: maxRequests, resetTime: Date.now() + windowMs };
  }
}

export async function lookupNumber(number: string) {
  const normalized = normalizeMSISDN(number);
  if (!normalized) return { error: "invalid" as const };
  const db = await admin();
  for (const len of PREFIX_LENGTHS) {
    if (normalized.length < len) continue;
    const prefix = normalized.substring(0, len);
    for (const table of OPERATOR_TABLES) {
      const { data, error } = await db
        .from(table)
        .select("prefix, city, provider, sim_card, province, nation, latitude, longitude")
        .eq("prefix", prefix)
        .not("city", "is", null)
        .neq("city", "")
        .limit(1);
      if (error || !data?.[0]) continue;
      const row = data[0];
      const prefixStr = toPrefixString(row.prefix);
      if (!prefixStr || prefixStr.length < 3) continue;
      return {
        result: {
          city: row.city?.trim() ?? null,
          province: row.province?.trim() ?? null,
          nation: row.nation?.trim() ?? null,
          provider: row.provider?.trim().toUpperCase() ?? null,
          sim_card: row.sim_card?.trim().toUpperCase() ?? null,
          latitude: row.latitude ? parseFloat(row.latitude) : null,
          longitude: row.longitude ? parseFloat(row.longitude) : null,
        },
      };
    }
  }
  return { error: "not_found" as const };
}
