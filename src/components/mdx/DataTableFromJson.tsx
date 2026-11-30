"use client";

import React, { Suspense } from "react";
import YouTubeTable from "@/components/tables/YouTubeTable";
import TikTokTableFromJson from "@/components/tables/TikTokTableFromJson";
import InstagramTableFromJson from "@/components/tables/InstagramTableFromJson";
import tiktok from "@/data/100-tiktok-indonesia.json";
import youtube from "@/data/100-youtube-indonesia.json";
import instagram from "@/data/100-instagram-indonesia.json";

type DatasetKey = "tiktok" | "youtube" | "instagram";



const datasets: Record<DatasetKey, any[]> = {
  tiktok,
  youtube,
  instagram,
};

export default function DataTableFromJson({ src, lang = "id" }: { src: DatasetKey; lang?: "id" | "en" }) {
  const data = datasets[src] || [];

  return (
    <Suspense fallback={
      <div className="animate-pulse">
        <div className="h-10 bg-muted rounded-lg mb-4"></div>
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-12 bg-muted rounded-lg"></div>
          ))}
        </div>
      </div>
    }>
      {src === "youtube" && <YouTubeTable data={data} lang={lang} />}
      {src === "tiktok" && <TikTokTableFromJson data={data} lang={lang} />}
      {src === "instagram" && <InstagramTableFromJson data={data} lang={lang} />}

      {/* JSON-LD ItemList for SEO */}
      {data && data.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ItemList",
              name:
                src === "youtube"
                  ? lang === "id"
                    ? "Daftar channel YouTube teratas"
                    : "Top YouTube channels"
                  : src === "tiktok"
                  ? lang === "id"
                    ? "Daftar akun TikTok teratas"
                    : "Top TikTok accounts"
                  : lang === "id"
                  ? "Daftar akun Instagram teratas"
                  : "Top Instagram accounts",
              itemListElement: data.slice(0, 100).map((d, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: String((d as any).full_name ?? (d as any).name ?? (d as any).title ?? ""),
              })),
            }),
          }}
        />
      )}
    </Suspense>
  );
}


