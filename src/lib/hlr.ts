export interface HlrData {
  phone: string;
  country: string | null;
  country_code: string | null;
  operator: string | null;
  original_operator: string | null;
  hlr: string | null;
  location: string | null;
  province: string | null;
  sim_card: string | null;
  sim_type?: string | null;
  latitude: number | null;
  longitude: number | null;
  network_type: string | null;
  ported: boolean | null;
  number_status: boolean | null;
  coords_estimated?: boolean | null;
  getContactTags?: string[] | null;
  contact_tags?: string[] | null;
  contact_name?: string | null;
  source: string | null;
  map_mark: string | null;
  cached: boolean | null;
  checked_at: string | null;
}

export interface HlrSuccess {
  success: true;
  data: HlrData;
}

export interface HlrFailure {
  success: false;
  error: { code: string; message?: string };
}

export type HlrResponse = HlrSuccess | HlrFailure;

export interface GeoResult {
  latitude: number;
  longitude: number;
  province: string | null;
  city: string | null;
}

export type GeoResponse = { success: true; data: GeoResult } | { success: false; error: { code: string } };

const ERROR_MESSAGES: Record<string, string> = {
  INVALID_PHONE: "Format nomor tidak valid.",
  MISSING_PHONE: "Format nomor tidak valid.",
  UNAUTHORIZED: "Layanan HLR belum dikonfigurasi dengan benar. Coba lagi nanti.",
  RATE_LIMITED: "Terlalu banyak permintaan, coba lagi nanti.",
  SOURCE_UNAVAILABLE: "Sumber data sedang bermasalah, coba lagi.",
  SOURCE_BLOCKED: "Sumber data sedang bermasalah, coba lagi.",
  SOURCE_CHANGED: "Sumber data sedang bermasalah, coba lagi.",
  PARSE_ERROR: "Sumber data sedang bermasalah, coba lagi.",
  BROWSER_TIMEOUT: "Permintaan memakan waktu terlalu lama, coba lagi.",
  INTERNAL_ERROR: "Terjadi kesalahan pada server, coba lagi.",
};

export function hlrErrorMessage(code: string | undefined): string {
  if (!code) return "Terjadi kesalahan, coba lagi.";
  return ERROR_MESSAGES[code] ?? "Terjadi kesalahan, coba lagi.";
}

/**
 * map_mark tidak selalu dikirim API, jadi turunkan dari source:
 * "Manual" = database Neon (🗺️), sumber lain = live Ceebydith (📍).
 */
export function hlrMapMark(data: HlrData): "📍" | "🗺️" | null {
  if (data.map_mark === "📍" || data.map_mark === "🗺️") return data.map_mark;
  if (data.source === "Manual") return "🗺️";
  if (data.source) return "📍";
  return null;
}

/**
 * Normalisasi nama operator ke brand singkat yang konsisten.
 * Sumber data mengirim format berbeda-beda, mis. "TELKOMSEL" vs
 * "Telkomunikasi Seluler (Telkomsel) - KartuHALO/Simpati/KartuAS".
 */
const OPERATOR_ALIASES: [RegExp, string][] = [
  [/telkomsel|simpati|\bhalo\b|kartu\s*as/i, "Telkomsel"],
  [/indosat|ooredoo|\bim3\b/i, "Indosat"],
  [/smartfren/i, "Smartfren"],
  [/\btri\b|hutchison|\b3\s*indonesia/i, "Tri"],
  [/axis/i, "Axis"],
  [/by\.?u/i, "by.U"],
  [/\bxl\b|axiata/i, "XL"],
];

export function normalizeOperatorName(value: string | null): string | null {
  if (!value) return null;
  const trimmed = value.trim().replace(/\s+/g, " ");
  if (!trimmed) return null;
  for (const [pattern, name] of OPERATOR_ALIASES) {
    if (pattern.test(trimmed)) return name;
  }
  return trimmed;
}

/**
 * Nama kontak/tag GetContact dari berbagai kemungkinan field API.
 * Mengembalikan array nama yang sudah dibersihkan; kosong bila tidak ada.
 */
export function hlrContactTags(data: HlrData): string[] {
  const list = data.getContactTags ?? data.contact_tags ?? null;
  if (Array.isArray(list)) {
    return list.map((tag) => String(tag).trim()).filter(Boolean);
  }
  const single = data.contact_name?.trim();
  return single ? [single] : [];
}

/** Operator tampilan: nama ternormalisasi, fallback ke nilai mentah. */
export function hlrOperatorName(data: HlrData): string | null {
  return normalizeOperatorName(data.operator);
}

/**
 * Normalisasi nama produk SIM card per segmen (dipisah "/").
 * Hanya merapikan ejaan yang dikenal — nilai spesifik tidak bisa
 * ditebak dari data HLR, jadi null tetap null.
 */
const SIM_CARD_ALIASES: [RegExp, string][] = [
  [/simpati/i, "SIMPATI"],
  [/halo/i, "HALO"],
  [/kartu\s*as/i, "KartuAS"],
  [/\btri\b|hutchison/i, "Tri"],
  [/by\.?u/i, "by.U"],
  [/axis/i, "Axis"],
  [/im3|impin|icare/i, "IM3"],
];

export function normalizeSimCard(value: string | null): string | null {
  if (!value) return null;
  const parts = value
    .split("/")
    .map((part) => part.trim())
    .filter(Boolean);
  if (!parts.length) return null;
  const normalized = parts.map((part) => {
    for (const [pattern, name] of SIM_CARD_ALIASES) {
      if (pattern.test(part)) return name;
    }
    return part;
  });
  return [...new Set(normalized)].join(" / ");
}

/** "Jember, Indonesia" -> "Jember": buang akhiran negara dari hlr/location. */
export function hlrPlaceName(value: string | null, country: string | null): string | null {
  if (!value) return null;
  const parts = value
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
  if (
    parts.length > 1 &&
    country &&
    parts[parts.length - 1].toLowerCase() === country.trim().toLowerCase()
  ) {
    parts.pop();
  }
  return parts.join(", ") || null;
}

/** Nomor tidak ditemukan bukan error: success true dengan operator/HLR kosong. */
export function isHlrNotFound(data: HlrData): boolean {
  return !data.operator && !data.hlr && !data.location;
}

export function hasCoordinates(
  data: HlrData,
): data is HlrData & { latitude: number; longitude: number } {
  const { latitude, longitude } = data;
  return (
    typeof latitude === "number" &&
    typeof longitude === "number" &&
    Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    !(latitude === 0 && longitude === 0)
  );
}

export function normalizePhoneNumber(input: string): string {
  let cleaned = input.replace(/[^\d+]/g, "");
  if (cleaned.startsWith("+")) cleaned = cleaned.substring(1);
  if (cleaned.startsWith("62")) cleaned = "0" + cleaned.substring(2);
  else if (cleaned.startsWith("8")) cleaned = "0" + cleaned;
  return cleaned;
}

/** Mengembalikan pesan error, atau null bila nomor valid. */
export function validatePhoneNumber(input: string): string | null {
  if (!/^[\d\s+\-]+$/.test(input)) {
    return "Hanya masukkan angka dengan format: 08xxxxxxxxx, 62xxxxxxxxx, atau +62xxxxxxxxx";
  }
  const digitsOnly = input.replace(/[^\d]/g, "");
  if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    return "Nomor telepon harus 10-15 digit";
  }
  if (!/^08\d{8,11}$/.test(normalizePhoneNumber(input))) {
    return "Format nomor telepon tidak valid. Gunakan format: 08xxxxxxxxx, 62xxxxxxxxx, atau +62xxxxxxxxx";
  }
  return null;
}
