import type { APIRoute } from "astro";
import { getAllPosts } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export const GET: APIRoute = async () => {
  const posts = (await getAllPosts())
    .map((post) => {
      const base = `${SITE_URL}/blog/${post.slug}`;
      const url = post.lang === "en" ? `${base}/en` : base;
      const note = post.excerpt ? `: ${post.excerpt}` : "";
      return `- [${post.title}](${url})${note}`;
    })
    .join("\n");

  const body = `# AlatLacak

> AlatLacak.com adalah alat HLR Lookup Indonesia untuk mengecek asal operator dan perkiraan wilayah registrasi sebuah nomor HP (GSM). Informasi bersifat administratif dari data HLR operator—bukan pelacakan lokasi GPS atau posisi real-time.

AlatLacak membantu memverifikasi nomor tak dikenal: mengenali operator (Telkomsel, Indosat, XL, Axis, Tri), kode area, dan perkiraan lokasi registrasi SIM. Mendukung format 08xxxx, 62xxxx, dan +62xxxx. Bahasa: Bahasa Indonesia.

Fitur: tabel Informasi Nomor (operator, status aktif, kab/kota, provinsi, negara, SIM card), peta ilustrasi wilayah registrasi, dan deteksi status nomor aktif. Hanya nomor Indonesia (+62). Tidak menampilkan nama pemilik, alamat, atau lokasi real-time. Belum ada API publik.

## Halaman Utama

- [Beranda](${SITE_URL}/): Cek asal operator dan perkiraan lokasi registrasi nomor HP.
- [Blog](${SITE_URL}/blog): Artikel, panduan, dan analisis seputar HLR, operator, dan keamanan digital.
- [Tentang](${SITE_URL}/about): Informasi tentang layanan AlatLacak.
- [Kontak](${SITE_URL}/contact): Hubungi tim AlatLacak.
- [Kebijakan Privasi](${SITE_URL}/privacy-policy): Bagaimana data pengguna ditangani.

## Artikel

${posts}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
