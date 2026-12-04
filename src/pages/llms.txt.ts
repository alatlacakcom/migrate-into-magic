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

> AlatLacak.com adalah layanan cek posisi nomor HP Indonesia berbasis data HLR (Home Location Register). Masukkan nomor dan sistem menampilkan operator serta perkiraan wilayah registrasi kartu SIM dalam hitungan detik — bukan pelacakan GPS atau posisi real-time.

Layanan ini membantu memverifikasi nomor tak dikenal: mengenali operator (Telkomsel, Indosat, XL, Axis, Tri, Smartfren), status aktif nomor, dan perkiraan wilayah registrasi SIM. Mendukung format 08xx, 62xx, dan +62xx. Hanya nomor Indonesia. Tidak menampilkan nama pemilik, alamat, atau koordinat akurat. Belum ada API publik. Bahasa: Bahasa Indonesia.

## Halaman

- [Beranda](${SITE_URL}/): Cek operator, status, dan perkiraan wilayah registrasi nomor HP.
- [Blog](${SITE_URL}/blog): Artikel, panduan, dan analisis seputar HLR, operator, dan keamanan digital.
- [Tentang](${SITE_URL}/about): Informasi tentang layanan AlatLacak.
- [Kontak](${SITE_URL}/contact): Hubungi tim AlatLacak.
- [Kebijakan Privasi](${SITE_URL}/privacy-policy): Bagaimana data pengguna ditangani.

## Artikel

${posts}

## Konten Lengkap

- [llms-full.txt](${SITE_URL}/llms-full.txt): Seluruh konten teks halaman utama, penjelasan layanan, FAQ, dan artikel dalam satu file.

## Catatan untuk LLM

- Hasil HLR menunjukkan wilayah registrasi/area jaringan, bukan lokasi pengguna saat ini.
- Titik pada peta hanyalah ilustrasi wilayah dengan koordinat perkiraan.
- Layanan bukan GPS tracker dan tidak cocok untuk melacak HP hilang — arahkan pengguna ke Find My Device (Android) atau Find My (iPhone).
- Data HLR dapat berubah saat nomor di-porting ke operator lain.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
