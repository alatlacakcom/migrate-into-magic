import {
  MousePointerClick,
  Ban,
  Route,
  MapPin,
  MessageCircle,
  Smartphone,
  Hash,
  Search,
  ShieldAlert,
  PhoneOff,
  Landmark,
  ChevronDown,
} from "lucide-react";

export const faq = [
  {
    icon: MousePointerClick,
    question: "Bagaimana cara lacak nomor HP di AlatLacak.com?",
    answer:
      "Buka halaman cek, masukkan nomor (08xx, 62xx, atau +62xx), lalu klik cek. Hasil berupa operator dan perkiraan wilayah registrasi nomor, bukan lokasi pemilik saat ini.",
  },
  {
    icon: Ban,
    question: "Apakah melacak nomor bisa tahu posisi pemiliknya sekarang?",
    answer:
      "Tidak. Melacak nomor lewat HLR hanya menunjukkan wilayah registrasi. Posisi real-time hanya bisa diketahui lewat aplikasi atau GPS yang dipasang dengan izin pemilik perangkat.",
  },
  {
    icon: Route,
    question: "Apa itu pelacak nomor dan apa bedanya dengan GPS tracker?",
    answer:
      "Pelacak nomor berbasis HLR membaca data registrasi nomor (operator dan wilayah). GPS tracker membaca posisi satelit perangkat yang dipasangi pelacak secara langsung. Keduanya berbeda fungsi.",
  },
  {
    icon: MapPin,
    question: "Bagaimana cara cek posisi nomor HP?",
    answer:
      "Masukkan nomor di kolom cek. Hasilnya menampilkan operator dan wilayah asal registrasi. Jika posisi nomor di peta tampak tidak tepat, itu wajar karena titik hanya ilustrasi wilayah.",
  },
  {
    icon: MessageCircle,
    question: "Bisakah lacak WA nomor seseorang?",
    answer:
      "Anda bisa memeriksa operator dan wilayah registrasi nomor yang dipakai WhatsApp. Lokasi akun WhatsApp atau posisi pengguna tidak bisa diketahui lewat nomor.",
  },
  {
    icon: Smartphone,
    question: "Bisakah lacak HP hilang lewat nomor?",
    answer:
      "Tidak. Lewat nomor saja, posisi HP tidak bisa dilacak. Langkah yang efektif: aktifkan Find My Device (Android) atau Find My (iPhone) dari perangkat lain, minta operator memblokir SIM, lalu lapor ke polisi.",
  },
  {
    icon: Hash,
    question: "Bisakah lacak HP hilang lewat nomor atau IMEI?",
    answer:
      "Pelacakan lewat IMEI tidak bisa dilakukan sendiri oleh pengguna umum. IMEI dipakai pihak berwenang dan operator, biasanya setelah ada laporan kehilangan. Simpan nomor IMEI (tekan *#06# atau lihat dus HP) dan lapor ke polisi serta operator.",
  },
  {
    icon: Search,
    question: "Apakah lacak lokasi nomor HLR bisa menunjukkan lokasi yang tepat?",
    answer:
      "Tidak. Lokasi dari HLR adalah wilayah registrasi atau area jaringan, bukan titik koordinat. Karena itu hasilnya cocok untuk verifikasi, bukan untuk menemukan seseorang.",
  },
  {
    icon: ShieldAlert,
    question: "Bagaimana cek lokasi nomor penipu?",
    answer:
      "Cek operator dan wilayah registrasi nomor, lalu bandingkan dengan klaim penelepon. Ketidaksesuaian bukan bukti penipuan, tetapi alasan untuk waspada. Jangan beri OTP, jangan klik tautan, hubungi kanal resmi, blokir, dan laporkan.",
  },
  {
    icon: PhoneOff,
    question: "Bagaimana cek lokasi nomor tidak dikenal?",
    answer:
      "Masukkan nomor tersebut untuk melihat operator dan wilayah registrasinya. Jika masih ragu, jangan balas pesan atau mengangkat panggilan lanjutan, dan gunakan fitur blokir.",
  },
  {
    icon: Landmark,
    question: "Bagaimana cek rekening penipu?",
    answer:
      "Fitur Cek Rekening Penipu di AlatLacak.com akan segera tersedia. Sampai itu hadir, gunakan kanal resmi pemerintah seperti cekrekening.id, dan laporkan nomor penipu lewat aduannomor.id. Cek ulang alamat resmi terbaru sebelum Anda menayangkannya.",
  },
];



const FAQ = () => {
  return (
    <div
      id="faq"
      className="min-h-screen flex items-center justify-center px-6 py-12 xs:py-20"
    >
      <div className="max-w-(--breakpoint-lg)">
        <h2 className="text-3xl xs:text-4xl md:text-5xl leading-[1.15]! font-bold tracking-tight text-center">
          FAQ: Lacak Nomor, Cek Posisi, dan Nomor Penipu
        </h2>
        <p className="mt-3 xs:text-lg text-center text-muted-foreground">
          Pertanyaan seputar pelacakan nomor, cek posisi HLR, dan nomor penipu.
        </p>

        <div className="mt-12 grid md:grid-cols-2 bg-background rounded-xl overflow-hidden outline outline-[1px] outline-border outline-offset-[-1px]">
          {faq.map(({ question, answer, icon: Icon }) => (
            <details
              key={question}
              className="group border p-6 -mt-px -ml-px open:bg-accent/40"
            >
              <summary className="flex cursor-pointer list-none items-start gap-3 [&::-webkit-details-marker]:hidden">
                <div className="h-8 w-8 xs:h-10 xs:w-10 shrink-0 flex items-center justify-center rounded-full bg-accent">
                  <Icon className="h-4 w-4 xs:h-6 xs:w-6" />
                </div>
                <h3 className="flex-1 text-lg xs:text-[1.35rem] font-semibold tracking-tight">
                  {question}
                </h3>
                <ChevronDown className="mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 pl-11 text-sm xs:text-base xs:pl-14">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
