"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";

export interface PhoneRecord {
  id: number;
  nama: string;
  tahun: number;
  harga: number;
}

function formatIDR(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function PhoneTable({ data }: { data: PhoneRecord[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return data;
    return data.filter((p) => p.nama.toLowerCase().includes(q));
  }, [query, data]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  return (
    <div className="mt-4">
      <div className="mb-4 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <div className="w-full sm:max-w-sm">
          <Input
            value={query}
            onChange={handleSearchChange}
            placeholder="Cari nama ponsel"
            className="h-11"
          />
        </div>
        <div className="text-sm text-muted-foreground">
          Menampilkan {filtered.length} item
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border bg-background">
        <table className="min-w-full text-sm">
          <thead className="bg-muted/50">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">#</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Nama</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Tahun</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Harga</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-t">
                <td className="px-4 py-3 whitespace-nowrap">{p.id}</td>
                <td className="px-4 py-3 whitespace-nowrap font-medium text-foreground">{p.nama}</td>
                <td className="px-4 py-3 whitespace-nowrap">{p.tahun}</td>
                <td className="px-4 py-3 whitespace-nowrap">{formatIDR(p.harga)}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td className="px-4 py-8 text-center text-muted-foreground" colSpan={4}>
                  Tidak ada hasil untuk &quot;{query}&quot;
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}


