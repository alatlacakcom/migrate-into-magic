import {
  BadgeDollarSign,
  Route,
  ShieldCheck,
  Truck,
  Undo2,
  UserRoundCheck,
  Globe,
  Smartphone,
  Database,
  Lock,
  HelpCircle,
  Activity,
} from "lucide-react";

export const faq = [
  {
    icon: Route,
    question: "Apa itu cek lokasi nomor berdasarkan HLR?",
    answer:
      "Cek lokasi nomor berdasarkan HLR adalah layanan untuk mengetahui wilayah registrasi kartu SIM berdasarkan data Home Location Register (HLR) operator. Informasi yang ditampilkan berupa area atau provinsi asal nomor, bukan lokasi GPS atau posisi real-time pengguna. Layanan ini umum digunakan dalam proses validasi nomor di Indonesia.",
  },
  {
    icon: ShieldCheck,
    question: "Seberapa akurat hasil cek lokasi nomor HLR Indonesia?",
    answer:
      "Akurasi cek lokasi nomor HLR Indonesia bergantung pada data registrasi operator seluler. Hasil biasanya menunjukkan wilayah awal atau area jaringan terakhir yang tercatat di HLR. Data ini cukup akurat untuk verifikasi wilayah, namun tidak mencerminkan posisi pengguna saat ini.",
  },
  {
    icon: UserRoundCheck,
    question: "Apakah layanan ini bisa digunakan untuk cek nomor HP aktif?",
    answer:
      "Ya, layanan ini dapat membantu cek nomor HP aktif dengan melihat apakah nomor terdaftar di sistem HLR operator. Jika nomor terdeteksi, besar kemungkinan kartu masih aktif atau pernah aktif dalam jaringan. Namun, status pulsa atau masa aktif detail tidak ditampilkan.",
  },
  {
    icon: Smartphone,
    question: "Apakah layanan ini bisa melacak lokasi real-time seseorang?",
    answer:
      "Tidak. Layanan cek lokasi nomor berdasarkan HLR tidak menyediakan pelacakan GPS, real-time tracking, atau pemantauan pergerakan pengguna. Sistem hanya membaca data jaringan HLR yang bersifat administratif dan non-invasif.",
  },
  {
    icon: Database,
    question: "Data apa saja yang ditampilkan dari hasil HLR lookup?",
    answer:
      "Hasil HLR lookup umumnya menampilkan informasi seperti operator seluler, negara, status jaringan, dan perkiraan wilayah registrasi. Tidak ada data pribadi seperti nama pemilik, alamat detail, atau koordinat lokasi yang ditampilkan (secara akurat), kami hanya menampilkan koordinat secara acak.",
  },
  {
    icon: Lock,
    question: "Apakah cek lokasi nomor ini aman dan legal di Indonesia?",
    answer:
      "Layanan ini aman digunakan karena hanya mengakses data teknis jaringan yang bersifat umum dan tidak melanggar privasi. Tidak ada pengambilan data sensitif atau identitas personal. Penggunaan difokuskan untuk validasi nomor dan kebutuhan administratif.",
  },
  {
    icon: Globe,
    question: "Apakah layanan ini hanya untuk nomor Indonesia?",
    answer:
      "Ya. Saat ini layanan cek lokasi nomor HLR hanya mendukung nomor Indonesia (+62). Sistem disesuaikan dengan struktur operator lokal agar hasil cek nomor HP aktif dan wilayah lebih relevan dan akurat.",
  },
  {
    icon: BadgeDollarSign,
    question: "Apakah layanan cek lokasi nomor ini berbayar?",
    answer:
      "Layanan cek lokasi nomor HLR dapat diakses gratis untuk penggunaan umum. Untuk kebutuhan profesional atau penggunaan berulang dalam skala lebih besar, tersedia layanan lanjutan dengan skema harga IDR yang disesuaikan dengan kebutuhan pengguna di Indonesia.",
  },
  {
    icon: Truck,
    question: "Siapa saja yang cocok menggunakan layanan ini?",
    answer:
      "Layanan ini cocok untuk pelaku bisnis online, admin marketplace, customer support, hingga individu yang ingin memverifikasi nomor sebelum dihubungi. Cek lokasi nomor berdasarkan HLR sering digunakan untuk validasi data dan pencegahan kesalahan kontak.",
  },
  {
    icon: Activity,
    question: "Apakah hasil HLR bisa berubah dari waktu ke waktu?",
    answer:
      "Ya. Data HLR dapat berubah jika nomor dipindahkan, di-porting ke operator lain, atau mengalami pembaruan jaringan. Karena itu, hasil cek lokasi nomor bersifat informatif pada saat pengecekan dilakukan.",
  },
  {
    icon: Undo2,
    question: "Mengapa nomor tidak terdeteksi saat dicek?",
    answer:
      "Nomor bisa tidak terdeteksi karena format salah, nomor sudah tidak aktif, atau prefix belum didukung sistem. Pastikan format benar seperti 08xxxxxxxxx, 62xxxxxxxxx, atau +62xxxxxxxxx sebelum melakukan pengecekan ulang.",
  },
  {
    icon: HelpCircle,
    question: "Apakah alatlacak.com menyediakan API publik?",
    answer:
      "Saat ini alatlacak.com belum menyediakan API untuk penggunaan publik. Semua layanan cek lokasi nomor HLR difokuskan melalui antarmuka web demi keamanan, stabilitas, dan kepatuhan penggunaan di Indonesia.",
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
          Sudah Siap Untuk Memulai
        </h2>
        <p className="mt-3 xs:text-lg text-center text-muted-foreground">
          Beberapa pertanyaan, Layanan cek nomor HLR dan lokasi kartu SIM.
        </p>

        <div className="mt-12 grid md:grid-cols-2 bg-background rounded-xl overflow-hidden outline outline-[1px] outline-border outline-offset-[-1px]">
          {faq.map(({ question, answer, icon: Icon }) => (
            <div key={question} className="border p-6 -mt-px -ml-px">
              <div className="h-8 w-8 xs:h-10 xs:w-10 flex items-center justify-center rounded-full bg-accent">
                <Icon className="h-4 w-4 xs:h-6 xs:w-6" />
              </div>
              <h3 className="mt-3 mb-2 flex items-start gap-2 text-lg xs:text-[1.35rem] font-semibold tracking-tight">
                {question}
              </h3>
              <p className="text-sm xs:text-base">{answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
