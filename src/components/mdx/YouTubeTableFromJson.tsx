"use client";

import YouTubeTable from "@/components/tables/YouTubeTable";
import youtube from "@/data/100-youtube-indonesia.json";

type DatasetKey = "youtube";

interface YouTubeTableFromJsonProps {
  src: DatasetKey;
  lang?: "id" | "en";
}

export default function YouTubeTableFromJson({ src, lang = "id" }: YouTubeTableFromJsonProps) {
  const datasets: Record<DatasetKey, typeof youtube> = {
    youtube,
  };
  const data = datasets[src] || [];
  return <YouTubeTable data={data} lang={lang} />;
}
