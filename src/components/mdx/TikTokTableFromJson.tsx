import React from "react";
import TikTokTableFromJsonTable from "@/components/tables/TikTokTableFromJson";
import bdBangladesh from "@/data/tiktok/tiktok-bangladesh-2025-10-28.json";
import brBrazil from "@/data/tiktok/tiktok-brasil-2025-10-28.json";
import egEgypt from "@/data/tiktok/tiktok-egypt-2025-10-28.json";
import globalData from "@/data/tiktok/tiktok-global-2025-10-29.json";
import inIndia from "@/data/tiktok/tiktok-india-2025-10-29.json";
import mxMexico from "@/data/tiktok/tiktok-mexico-2025-10-29.json";
import ngNigeria from "@/data/tiktok/tiktok-nigeria-2025-10-29.json";
import pkPakistan from "@/data/tiktok/tiktok-pakistan-2025-10-29.json";
import phPhilippines from "@/data/tiktok/tiktok-philippins-2025-10-29.json";
import ruRussia from "@/data/tiktok/tiktok-russia-2025-10-29.json";
import usUsa from "@/data/tiktok/tiktok-usa-2025-10-29.json";
import vnVietnam from "@/data/tiktok/tiktok-vietnam-2025-10-29.json";
import idData from "@/data/100-tiktok-indonesia.json";

import type { TikTokRecord } from "@/components/tables/TikTokTableFromJson";

type DatasetKey = 
  | "bangladesh" 
  | "brazil" 
  | "egypt" 
  | "global" 
  | "india" 
  | "mexico" 
  | "nigeria" 
  | "pakistan" 
  | "philippines" 
  | "russia" 
  | "usa" 
  | "vietnam"
  | "tiktok";

const datasets: Record<DatasetKey, TikTokRecord[]> = {
  bangladesh: bdBangladesh,
  brazil: brBrazil,
  egypt: egEgypt,
  global: globalData,
  india: inIndia,
  mexico: mxMexico,
  nigeria: ngNigeria,
  pakistan: pkPakistan,
  philippines: phPhilippines,
  russia: ruRussia,
  usa: usUsa,
  vietnam: vnVietnam,
  tiktok: idData,
};

interface TikTokTableFromJsonProps {
  src: DatasetKey;
  lang?: 'id' | 'en';
}

export default function TikTokTableFromJson({ src, lang = 'id' }: TikTokTableFromJsonProps) {
  const data = datasets[src] || [];
  return <TikTokTableFromJsonTable data={data} lang={lang} />;
}

