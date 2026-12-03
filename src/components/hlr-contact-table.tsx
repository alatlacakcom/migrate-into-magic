"use client";

import { useMemo } from "react";
import { Lock, Users } from "lucide-react";
import { hlrContactTags, type HlrData } from "@/lib/hlr";

// Bahan generate alias — bukan nama orang asli.
const CONTACT_HONORIFIC = [
  "Bang", "Pak", "Mas", "Kak", "Om", "Teh", "Cah", "Bu", "Dek",
];
const CONTACT_NAME = [
  "Bambang", "Budi", "Siti", "Ahmad", "Dewi", "Joko", "Sari", "Agus",
  "Maya", "Doni", "Rina", "Eko", "Fajar", "Nisa", "Hendra", "Ratna",
  "Yoga", "Wati", "Rudi", "Dian", "Lina", "Bhendol", "Gentong",
  "Cemplung", "Brengsek", "Coleng", "Pleng", "Njir", "Gelo", "Bloon",
];
const CONTACT_ROLE = [
  "Ban", "Tambal", "Bengkel", "Galon", "Warteg", "Ojol", "Kost", "RT",
  "Kuli", "Laundry", "Kopi", "Gorengan", "Soto", "Bakso", "Listrik",
  "Kunci", "Kurir", "Penjual", "Konter", "Toko", "Travel", "Pulsa",
  "Token", "Buah", "Angkut", "Bangunan", "Sate", "Es", "Tukang",
];

// Pola jumlah kata per baris: 5 hitungan berbeda (2-6 kata),
// pengulangan selalu tidak berdekatan.
const WORD_COUNTS = [3, 5, 2, 6, 4, 3, 5, 2, 4, 6, 3, 5];

/** PRNG deterministik per nomor+index agar nama stabil antar render. */
function seededRandom(seed: number): () => number {
  let state = seed || 1;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

function randomName(rand: () => number, wordCount: number): string {
  const pick = <T,>(list: T[]) => list[Math.floor(rand() * list.length)];
  const words: string[] = [];
  if (rand() < 0.5) words.push(pick(CONTACT_HONORIFIC)); // opsional: Bang/Pak/Mas/dst
  words.push(pick(CONTACT_NAME));
  while (words.length < wordCount) words.push(pick(CONTACT_ROLE));
  words.length = wordCount;
  // Acak semua huruf (panjang & spasi tetap) agar inspect element
  // tidak menemukan nama yang bisa dibaca.
  return words
    .map((word) =>
      [...word]
        .map((ch) => (ch === " " ? " " : String.fromCharCode(97 + Math.floor(rand() * 26))))
        .join(""),
    )
    .join(" ");
}

/**
 * Tag placeholder: jumlah sel diturunkan dari 2 digit terakhir nomor,
 * jumlah kata mengikuti WORD_COUNTS, huruf diacak — tetap disamarkan (blur).
 */
function placeholderTags(phone: string): string[] {
  const digits = phone.replace(/\D/g, "");
  const seed = Number(digits.slice(-2)) || 0;
  const count = (seed % 8) + 2;
  const baseSeed = Number(digits.slice(-6)) || 1;
  return Array.from({ length: count }, (_, i) => {
    const rand = seededRandom(baseSeed * 31 + i * 101);
    return randomName(rand, WORD_COUNTS[i % WORD_COUNTS.length]);
  });
}

function BlurredValue({ value }: { value: string }) {
  return (
    <>
      <span
        aria-hidden="true"
        className="block truncate font-medium text-foreground blur-[5px] select-none pointer-events-none"
      >
        {value}
      </span>
      <span className="sr-only">Disembunyikan</span>
    </>
  );
}

export default function HlrContactTable({ data }: { data: HlrData }) {
  const tags = useMemo(() => {
    const realTags = hlrContactTags(data);
    return realTags.length ? realTags : placeholderTags(data.phone);
  }, [data]);
  if (!tags.length) return null;

  return (
    <div className="mt-4 animate-fade-in">
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="flex items-center justify-between gap-3 border-b border-border bg-muted px-4 py-2.5 sm:px-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Users className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            Tag GetContact ({tags.length})
          </h3>
        </div>
        <table className="w-full border-collapse bg-card text-left text-sm">
          <thead className="sr-only">
            <tr>
              <th scope="col">#</th>
              <th scope="col">Nama</th>
            </tr>
          </thead>
          <tbody>
            {tags.map((tag, index) => (
              <tr key={index} className="border-b border-border last:border-b-0">
                <th
                  scope="row"
                  className="w-[38%] border-r border-border px-4 py-2.5 align-top font-medium text-muted-foreground sm:w-[34%] sm:py-3"
                >
                  #{index + 1}
                </th>
                <td className="wrap-break-word px-4 py-2.5 text-foreground sm:py-3">
                  <BlurredValue value={tag} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
        <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        Nama tag GetContact disamarkan untuk privasi.
      </p>
    </div>
  );
}
