"use client";

import React, { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { formatMetric, makeProfileImage } from "@/components/tables/table-utils";

export interface TikTokRecord {
  image?: string | null;
  image_src?: string | null;
  full_name?: string | null;
  name?: string | null;
  followers_count?: number | null;
  following_count?: number | null;
  likes_count?: number | null;
  nation?: string;
  nation_code?: string;
}

interface TikTokTableFromJsonProps {
  data: TikTokRecord[];
  lang?: 'id' | 'en';
}

export default function TikTokTableFromJson({ data, lang = 'id' }: TikTokTableFromJsonProps) {
  const [query, setQuery] = useState("");

  const sortedData = useMemo(() => {
    const copy = [...data];
    copy.sort((a, b) => {
      const af = a.followers_count ?? -Infinity;
      const bf = b.followers_count ?? -Infinity;
      return bf - af;
    });
    return copy;
  }, [data]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sortedData;
    return sortedData.filter((record) => {
      const name = record.full_name?.toLowerCase() || "";
      const username = record.name?.toLowerCase() || "";
      return name.includes(q) || username.includes(q);
    });
  }, [query, sortedData]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const headers = {
    id: {
      no: "No",
      name: "Name",
      username: "Username",
      followers: "Followers",
      following: "Following",
      likes: "Likes",
      showing: "Menampilkan",
      noResults: "Tidak ada hasil untuk",
      searchPlaceholder: "Cari nama atau username..."
    },
    en: {
      no: "No",
      name: "Name",
      username: "Username",
      followers: "Followers",
      following: "Following",
      likes: "Likes",
      showing: "Showing",
      noResults: "No results for",
      searchPlaceholder: "Search by name or username..."
    }
  };

  const t = headers[lang];
  const medals = ["🥇", "🥈", "🥉"] as const;

  return (
    <div className="mt-4">
      <div className="mb-4 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <div className="w-full sm:max-w-sm">
          <Input
            value={query}
            onChange={handleSearchChange}
            placeholder={t.searchPlaceholder}
            className="h-11"
          />
        </div>
        <div className="text-sm text-muted-foreground">
          {t.showing} {filtered.length} item{filtered.length !== 1 ? 's' : ''}
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border bg-background hidden sm:block">
        <table className="min-w-full text-sm">
          <caption className="sr-only">{lang === 'id' ? 'Daftar akun TikTok teratas' : 'Top TikTok accounts'}</caption>
          <thead className="bg-muted/50">
            <tr>
              <th scope="col" className="px-4 py-3 text-left font-medium text-muted-foreground w-16">{t.no}</th>
              <th scope="col" className="px-4 py-3 text-left font-medium text-muted-foreground w-20">Profile</th>
              <th scope="col" className="px-4 py-3 text-left font-medium text-muted-foreground">{t.name}</th>
              <th scope="col" className="px-4 py-3 text-left font-medium text-muted-foreground">{t.username}</th>
              <th scope="col" className="px-4 py-3 text-left font-medium text-muted-foreground">{t.followers}</th>
              <th scope="col" className="px-4 py-3 text-left font-medium text-muted-foreground">{t.following}</th>
              <th scope="col" className="px-4 py-3 text-left font-medium text-muted-foreground">{t.likes}</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((record, idx) => {
              const stableKey = record.name || record.full_name || `row-${idx}`;
              return (
              <tr key={stableKey} className="border-t hover:bg-muted/50 transition-colors">
                <td className="px-4 py-3 whitespace-nowrap">{idx + 1}</td>
                <td className="px-4 py-3 whitespace-nowrap">
                  {makeProfileImage(record.image_src ?? record.image, record.full_name || record.name || "profile", 50)}
                </td>
                <td className="px-4 py-3 whitespace-nowrap font-medium text-foreground">
                  {record.full_name || "-"}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-foreground/80">
                  {record.name ? `@${record.name}` : "-"}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">{formatMetric(record.followers_count)}</td>
                <td className="px-4 py-3 whitespace-nowrap">{formatMetric(record.following_count)}</td>
                <td className="px-4 py-3 whitespace-nowrap">{formatMetric(record.likes_count)}</td>
              </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td className="px-4 py-8 text-center text-muted-foreground" colSpan={7}>
                  {t.noResults} &quot;{query}&quot;
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <section className="not-prose sm:hidden max-w-md mx-auto px-0 w-full">
        <ol className="grid grid-cols-1 gap-4 list-none p-0 m-0 !pl-0 !mb-0">
          {filtered.map((record, idx) => {
            const stableKey = record.name || record.full_name || `item-${idx}`;
            return (
            <li key={stableKey} value={idx + 1} className="list-none">
              <article className="relative rounded-xl border border-gray-200 dark:border-white/5 bg-white dark:bg-gradient-to-b dark:from-neutral-900 dark:to-black pt-8 px-4 pb-4 shadow-lg shadow-black/10">
                <div className="absolute top-2 left-2 bg-white text-gray-900 dark:bg-white/10 dark:text-white text-xs px-2 py-1 rounded-full font-medium z-20 shadow">
                  #{idx + 1}
                </div>
                <header className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <figure className="relative m-0 p-0 leading-none shrink-0">
                      <div className="relative">
                        <div className="rounded-full">
                          {makeProfileImage(record.image, record.full_name || record.name || "profile", 100, true, "rgba(16,163,127,0.2)")}
                        </div>
                        {idx < 3 && (
                          <div className="absolute -top-1 -right-1 text-xl select-none">
                            {medals[idx]}
                          </div>
                        )}
                      </div>
                    </figure>
                    <div className="min-w-0">
                      <div className="font-semibold text-gray-900 dark:text-white truncate">
                        {record.full_name || "-"}
                      </div>
                      <div className="mt-1 inline-flex items-center max-w-full">
                        <span className="px-2 py-0.5 text-[11px] rounded-full bg-gray-100 text-gray-700 dark:bg-white/5 dark:text-gray-300 truncate">
                          {record.name ? `@${record.name}` : "-"}
                        </span>
                      </div>
                      <div className="text-[11px] text-gray-500 dark:text-gray-400 mt-1 flex flex-wrap gap-x-3 gap-y-1">
                        <span>👥 {formatMetric(record.followers_count)} {t.followers.toLowerCase()}</span>
                        <span>❤️ {formatMetric(record.likes_count)} {t.likes.toLowerCase()}</span>
                      </div>
                    </div>
                  </div>
                  <aside className="text-right shrink-0">
                    <div className="text-[11px] text-gray-500 dark:text-gray-400">{t.followers}</div>
                    <div className="font-semibold text-gray-900 dark:text-white text-sm leading-5">{formatMetric(record.followers_count)}</div>
                  </aside>
                </header>

                <section className="mt-3">
                  <ul className="not-prose grid grid-cols-3 gap-2 list-none p-0 m-0 !pl-0 !mb-0">
                    <li className="rounded-lg bg-gray-100 dark:bg-white/5 px-3 py-2 text-center">
                      <p className="text-[10px] text-gray-500 dark:text-gray-400 mb-0.5">{t.followers}</p>
                      <p className="text-gray-900 dark:text-white font-medium text-sm">{formatMetric(record.followers_count)}</p>
                    </li>
                    <li className="rounded-lg bg-gray-100 dark:bg-white/5 px-3 py-2 text-center">
                      <p className="text-[10px] text-gray-500 dark:text-gray-400 mb-0.5">{t.following}</p>
                      <p className="text-gray-900 dark:text-white font-medium text-sm">{formatMetric(record.following_count)}</p>
                    </li>
                    <li className="rounded-lg bg-gray-100 dark:bg-white/5 px-3 py-2 text-center">
                      <p className="text-[10px] text-gray-500 dark:text-gray-400 mb-0.5">{t.likes}</p>
                      <p className="text-gray-900 dark:text-white font-medium text-sm">{formatMetric(record.likes_count)}</p>
                    </li>
                  </ul>
                </section>
              </article>
            </li>
            );
          })}
        </ol>
        {filtered.length === 0 && (
          <div className="rounded-xl border border-white/5 bg-neutral-900 p-8 text-center text-muted-foreground">
            {t.noResults} &quot;{query}&quot;
          </div>
        )}
      </section>
    </div>
  );
}


