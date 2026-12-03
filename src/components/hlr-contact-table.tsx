"use client";

import { Lock, Users } from "lucide-react";
import { hlrContactTags, type HlrData } from "@/lib/hlr";

/**
 * Tag placeholder: jumlah sel diturunkan dari 2 digit terakhir nomor,
 * murni untuk variasi visual — nilainya tetap disamarkan (blur).
 */
function placeholderTags(phone: string): string[] {
  const digits = phone.replace(/\D/g, "");
  const seed = Number(digits.slice(-2)) || 0;
  const count = (seed % 8) + 2;
  return Array.from({ length: count }, (_, i) => `Kontak ${String(i + 1).padStart(2, "0")}`);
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
  const realTags = hlrContactTags(data);
  const tags = realTags.length ? realTags : placeholderTags(data.phone);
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
              <th scope="col">Tag</th>
              <th scope="col">Nama Tag</th>
            </tr>
          </thead>
          <tbody>
            {tags.map((tag, index) => (
              <tr key={index} className="border-b border-border last:border-b-0">
                <th
                  scope="row"
                  className="w-[38%] border-r border-border px-4 py-2.5 align-top font-medium text-muted-foreground sm:w-[34%] sm:py-3"
                >
                  Tag {index + 1}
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
