"use client";

import React, { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { formatMetric, makeProfileImage } from "@/components/tables/table-utils";

export interface YouTubeRecord {
  id?: string | null;
  image?: string | null;
  image_src?: string | null;
  name?: string | null;
  full_name?: string | null;
  followers_count?: number | null;
  subscribers_count?: number | null;
  videos_count?: number | null;
  views_count?: number | null;
  date?: string | null;
}

interface YouTubeTableProps {
  data: YouTubeRecord[];
  lang?: "id" | "en";
}

function formatDate(date?: string | null) {
  if (!date) return "-";
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "-";

  const monthNames = [
    "Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des",
  ];
  return `${parsed.getDate()} ${monthNames[parsed.getMonth()]} ${parsed.getFullYear()}`;
}

const headers = {
  id: {
    no: "No",
    name: "Nama",
    username: "Username",
    subscribers: "Subscribers",
    videos: "Video",
    views: "Views",
    joined: "Bergabung",
    showing: "Menampilkan",
    searchPlaceholder: "Cari channel...",
    noResults: "Tidak ada hasil untuk",
  },
  en: {
    no: "No",
    name: "Name",
    username: "Username",
    subscribers: "Subscribers",
    videos: "Videos",
    views: "Views",
    joined: "Joined",
    showing: "Showing",
    searchPlaceholder: "Search channels...",
    noResults: "No results for",
  },
};

export default function YouTubeTable({ data, lang = "id" }: YouTubeTableProps) {
  const [query, setQuery] = useState("");
  const t = headers[lang];
  const medals = ["🥇", "🥈", "🥉"] as const;

  const sortedData = useMemo(() => {
    return [...data].sort((a, b) => {
      const aValue = a.followers_count ?? a.subscribers_count ?? -Infinity;
      const bValue = b.followers_count ?? b.subscribers_count ?? -Infinity;
      return bValue - aValue;
    });
  }, [data]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sortedData;
    return sortedData.filter((item) => {
      const fullName = item.full_name?.toLowerCase() ?? "";
      const handle = item.name?.toLowerCase() ?? "";
      return fullName.includes(q) || handle.includes(q);
    });
  }, [query, sortedData]);

  return (
    <div className="mt-4">
      <div className="mb-4 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <div className="w-full sm:max-w-sm">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="h-11"
          />
        </div>
        <div className="text-sm text-muted-foreground">
          {t.showing} {filtered.length} item{filtered.length !== 1 ? "s" : ""}
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border bg-background hidden sm:block">
        <table className="min-w-full text-sm">
          <caption className="sr-only">{lang === 'id' ? 'Daftar channel YouTube teratas' : 'Top YouTube channels'}</caption>
          <thead className="bg-muted/50">
            <tr>
              <th scope="col" className="px-4 py-3 text-left font-medium text-muted-foreground w-16">{t.no}</th>
              <th scope="col" className="px-4 py-3 text-left font-medium text-muted-foreground">Profile</th>
              <th scope="col" className="px-4 py-3 text-left font-medium text-muted-foreground">{t.name}</th>
              <th scope="col" className="px-4 py-3 text-left font-medium text-muted-foreground">{t.username}</th>
              <th scope="col" className="px-4 py-3 text-left font-medium text-muted-foreground">{t.subscribers}</th>
              <th scope="col" className="px-4 py-3 text-left font-medium text-muted-foreground">{t.videos}</th>
              <th scope="col" className="px-4 py-3 text-left font-medium text-muted-foreground">{t.views}</th>
              <th scope="col" className="px-4 py-3 text-left font-medium text-muted-foreground">{t.joined}</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((record, idx) => {
              const key = record.id || record.name || record.full_name || `row-${idx}`;
              return (
                <tr key={key} className="border-t hover:bg-muted/50 transition-colors">
                  <td className="px-4 py-3 whitespace-nowrap">{idx + 1}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{makeProfileImage(record.image_src ?? record.image, record.full_name ?? record.name, 48)}</td>
                  <td className="px-4 py-3 whitespace-nowrap font-medium text-foreground">{record.full_name ?? record.name ?? "-"}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-foreground/80">{record.name ?? "-"}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{formatMetric(record.followers_count ?? record.subscribers_count)}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{formatMetric(record.videos_count)}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{formatMetric(record.views_count)}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{formatDate(record.date)}</td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td className="px-4 py-8 text-center text-muted-foreground" colSpan={8}>
                  {t.noResults} "{query}"
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <section className="not-prose sm:hidden max-w-md mx-auto px-0 w-full">
        <ol className="grid grid-cols-1 gap-4 list-none p-0 m-0 !pl-0 !mb-0">
          {filtered.map((record, idx) => {
            const key = record.id || record.name || record.full_name || `item-${idx}`;
            const username = record.name ? `@${record.name.replace(/^@/, "")}` : "-";
            return (
              <li key={key} className="list-none">
                  <article className="relative rounded-xl border border-gray-200 dark:border-white/5 bg-white dark:bg-gradient-to-b dark:from-neutral-900 dark:to-black pt-8 px-4 pb-4 shadow-lg shadow-black/10">
                    <div className="absolute top-2 left-2 bg-white text-gray-900 dark:bg-white/10 dark:text-white text-xs px-2 py-1 rounded-full font-medium z-20 shadow">#{idx + 1}</div>
                  <header className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <figure className="relative m-0 p-0 leading-none shrink-0">
                        <div className="relative">
                          <div className="rounded-full">
                            {makeProfileImage(record.image_src ?? record.image, record.full_name ?? record.name, 100, true)}
                          </div>
                          {idx < medals.length && (
                            <div className="absolute -top-1 -right-1 text-xl select-none">{medals[idx]}</div>
                          )}
                        </div>
                      </figure>
                      <div className="min-w-0">
                        <div className="font-semibold text-gray-900 dark:text-white truncate">{record.full_name ?? record.name ?? "-"}</div>
                        <div className="mt-1 inline-flex items-center max-w-full">
                          <span className="px-2 py-0.5 text-[11px] rounded-full bg-gray-100 text-gray-700 dark:bg-white/5 dark:text-gray-300 truncate">{username}</span>
                        </div>
                        <div className="text-[11px] text-gray-500 dark:text-gray-400 mt-1 flex flex-wrap gap-x-3 gap-y-1">
                          <span>👥 {formatMetric(record.followers_count ?? record.subscribers_count)} {t.subscribers.toLowerCase()}</span>
                          <span>▶️ {formatMetric(record.views_count)} {t.views.toLowerCase()}</span>
                        </div>
                      </div>
                    </div>
                    <aside className="text-right shrink-0">
                      <div className="text-[11px] text-gray-500 dark:text-gray-400">{t.subscribers}</div>
                      <div className="font-semibold text-gray-900 dark:text-white text-sm leading-5">{formatMetric(record.followers_count ?? record.subscribers_count)}</div>
                    </aside>
                  </header>

                  <section className="mt-3">
                    <ul className="grid grid-cols-3 gap-2 list-none p-0 m-0 !pl-0 !mb-0">
                      <li className="rounded-lg bg-gray-100 dark:bg-white/5 px-3 py-2 text-center">
                        <p className="text-[10px] text-gray-500 dark:text-gray-400 mb-0.5">{t.subscribers}</p>
                        <p className="text-gray-900 dark:text-white font-medium text-sm">{formatMetric(record.followers_count ?? record.subscribers_count)}</p>
                      </li>
                      <li className="rounded-lg bg-gray-100 dark:bg-white/5 px-3 py-2 text-center">
                        <p className="text-[10px] text-gray-500 dark:text-gray-400 mb-0.5">{t.views}</p>
                        <p className="text-gray-900 dark:text-white font-medium text-sm">{formatMetric(record.views_count)}</p>
                      </li>
                      <li className="rounded-lg bg-gray-100 dark:bg-white/5 px-3 py-2 text-center">
                        <p className="text-[10px] text-gray-500 dark:text-gray-400 mb-0.5">{t.videos}</p>
                        <p className="text-gray-900 dark:text-white font-medium text-sm">{formatMetric(record.videos_count)}</p>
                      </li>
                    </ul>
                  </section>
                </article>
              </li>
            );
          })}
          {filtered.length === 0 && (
            <div className="rounded-xl border border-white/5 bg-neutral-900 p-8 text-center text-muted-foreground">{t.noResults} &quot;{query}&quot;</div>
          )}
        </ol>
      </section>
    </div>
  );
}
