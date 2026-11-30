"use client";

import InstagramTableFromJsonTable from "@/components/tables/InstagramTableFromJson";
import instagram from "@/data/100-instagram-indonesia.json";

type DatasetKey = "instagram";

interface InstagramTableFromJsonProps {
  src: DatasetKey;
  lang?: "id" | "en";
}

export default function InstagramTableFromJson({ src, lang = "id" }: InstagramTableFromJsonProps) {
  const datasets: Record<DatasetKey, typeof instagram> = {
    instagram,
  };
  const data = datasets[src] || [];
  return <InstagramTableFromJsonTable data={data} lang={lang} />;
}
