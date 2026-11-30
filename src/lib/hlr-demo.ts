export const DEMO_PHONE_NUMBER = "+6288852147963";

export interface DemoHLRResult {
  number: string;
  provider: string;
  numberType: string;
  status: string;
  country: string;
  city: string;
  latitude: string;
  longitude: string;
  getContactTags: string[];
}

const OPERATORS: { provider: string; prefixes: string[] }[] = [
  {
    provider: "Telkomsel",
    prefixes: ["0811", "0812", "0813", "0821", "0822", "0823", "0851", "0852", "0853"],
  },
  {
    provider: "Indosat",
    prefixes: ["0814", "0815", "0816", "0855", "0856", "0857", "0858", "0895", "0896", "0897", "0898", "0899"],
  },
  {
    provider: "XL",
    prefixes: ["0817", "0818", "0819", "0859", "0877", "0878", "0831", "0832", "0833", "0838"],
  },
  {
    provider: "Smartfren",
    prefixes: ["0881", "0882", "0883", "0884", "0885", "0886", "0887", "0888", "0889"],
  },
];

const DEMO_GETCONTACT_TAGS = ["Budi Santoso", "Pak Budi Kantor", "Budi Kurir", "Mas Budi", "Budi Bengkel"];

export function getDemoHLRResult(normalizedNumber: string): DemoHLRResult | null {
  const prefix = normalizedNumber.slice(0, 4);
  const operator = OPERATORS.find((op) => op.prefixes.includes(prefix));
  if (!operator) return null;

  return {
    number: `+62${normalizedNumber.slice(1)}`,
    provider: operator.provider,
    numberType: "Prabayar",
    status: "Aktif",
    country: "Indonesia",
    city: "Jakarta",
    latitude: "210492304",
    longitude: "023002349",
    getContactTags: DEMO_GETCONTACT_TAGS,
  };
}
