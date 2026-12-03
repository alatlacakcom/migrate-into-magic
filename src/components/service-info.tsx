import {
  BadgeDollarSign,
  ShieldCheck,
  Undo2,
  UserRoundCheck,
  Globe,
  Database,
  Lock,
  HelpCircle,
  Activity,
  MapPin,
  ListChecks,
  MousePointerClick,
  Signal,
  Users,
  Code,
} from "lucide-react";

export const serviceInfo = [
  {
    icon: MapPin,
    question: "Layanan Cek Posisi Nomor HP",
    answer:
      "AlatLacak.com adalah layanan cek posisi nomor HP berbasis data HLR (Home Location Register) untuk nomor Indonesia. Masukkan nomor, dan sistem menampilkan operator serta perkiraan wilayah registrasi kartu SIM dalam hitungan detik, langsung dari browser tanpa instal aplikasi.",
  },
  {
    icon: ListChecks,
    question: "Fungsi Utama",
    answer:
      "Layanan ini membaca data administratif HLR operator untuk mengetahui wilayah atau provinsi tempat nomor pertama kali terdaftar. Informasi ini umum dipakai untuk validasi nomor, verifikasi pelanggan, dan memastikan asal sebuah nomor sebelum dihubungi.",
  },
  {
    icon: MousePointerClick,
    question: "Cara Menggunakan",
    answer:
      "Buka situs, masukkan nomor yang ingin dicek, lalu klik cek. Sistem otomatis menormalkan format nomor dan menampilkan operator serta wilayah registrasi dalam hitungan detik, lengkap dengan peta ilustrasi.",
  },
  {
    icon: ShieldCheck,
    question: "Tingkat Keandalan Hasil",
    answer:
      "Hasil bergantung pada data registrasi operator. Untuk memeriksa wilayah awal dan operator, hasilnya cukup berguna. Namun hasil tidak mencerminkan posisi pengguna saat ini, dan titik di peta hanyalah ilustrasi wilayah dengan koordinat acak.",
  },
  {
    icon: Activity,
    question: "Cek Nomor Aktif",
    answer:
      "Layanan membantu memeriksa apakah nomor terdaftar di sistem HLR operator. Jika terdeteksi, kemungkinan besar kartu masih aktif atau pernah aktif. Sisa pulsa dan masa aktif detail tidak ditampilkan.",
  },
  {
    icon: Lock,
    question: "Bukan Pelacak Real-Time",
    answer:
      "AlatLacak tidak menyediakan pelacakan GPS, pemantauan pergerakan, maupun lokasi real-time seseorang. Untuk perangkat milik sendiri, gunakan Find My Device (Android) atau Find My (iPhone). Untuk kendaraan atau aset, gunakan GPS tracker dengan izin pemilik.",
  },
  {
    icon: Database,
    question: "Data yang Ditampilkan",
    answer:
      "Hasil umumnya mencakup operator seluler, negara, status jaringan, dan perkiraan wilayah registrasi. Nama pemilik, alamat, dan koordinat akurat tidak ditampilkan.",
  },
  {
    icon: Signal,
    question: "Operator yang Didukung",
    answer:
      "Sistem mengenali prefix Telkomsel (Halo, Simpati, Kartu AS), Indosat (IM3, Mentari), XL Axiata (XL, Axis), Three, dan Smartfren, termasuk sejumlah merek lama.",
  },
  {
    icon: UserRoundCheck,
    question: "Penggunaan yang Bertanggung Jawab",
    answer:
      "Layanan hanya memakai data teknis jaringan, bukan identitas pribadi. Gunakan untuk memverifikasi dan berhati-hati, bukan untuk mengintai orang lain, karena penyalahgunaan data dapat berurusan dengan hukum.",
  },
  {
    icon: Globe,
    question: "Cakupan Nomor",
    answer:
      "Saat ini hanya nomor Indonesia (+62) yang didukung, dengan format 08xx, 62xx, atau +62xx. Sistem disesuaikan dengan struktur operator lokal agar hasil lebih relevan.",
  },
  {
    icon: BadgeDollarSign,
    question: "Gratis dan Berbayar",
    answer:
      "Penggunaan umum dapat diakses gratis. Untuk kebutuhan profesional atau pengecekan berulang dalam jumlah besar, tersedia layanan lanjutan dengan harga dalam rupiah.",
  },
  {
    icon: Users,
    question: "Cocok untuk Siapa",
    answer:
      "Pelaku toko online, admin marketplace, tim customer support, dan individu yang ingin memverifikasi nomor sebelum menghubungi.",
  },
  {
    icon: Undo2,
    question: "Hasil Bisa Berubah",
    answer:
      "Data HLR dapat berubah bila nomor dipindahkan ke operator lain (porting) atau jaringan diperbarui, sehingga hasil bersifat informatif pada saat pengecekan.",
  },
  {
    icon: HelpCircle,
    question: "Jika Nomor Tidak Terdeteksi",
    answer:
      "Penyebab umum: format salah, nomor sudah tidak aktif, atau prefix belum didukung. Pastikan format 08xx, 62xx, atau +62xx sebelum mencoba lagi.",
  },
  {
    icon: Code,
    question: "API",
    answer:
      "Saat ini AlatLacak.com belum menyediakan API publik. Layanan hanya lewat antarmuka web demi keamanan dan stabilitas.",
  },
];



const ServiceInfo = () => {
  return (
    <div
      id="service-info"
      className="min-h-screen flex items-center justify-center px-6 py-12 xs:py-20"
    >
      <div className="max-w-(--breakpoint-lg)">
        <h2 className="text-3xl xs:text-4xl md:text-5xl leading-[1.15]! font-bold tracking-tight text-center">
          Layanan Cek Posisi Nomor HP
        </h2>
        <p className="mt-3 xs:text-lg text-center text-muted-foreground">
          Penjelasan layanan cek posisi nomor HP berbasis data HLR.
        </p>

        <div className="mt-12 grid md:grid-cols-2 bg-background rounded-xl overflow-hidden outline outline-[1px] outline-border outline-offset-[-1px]">
          {serviceInfo.map(({ question, answer, icon: Icon }) => (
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

export default ServiceInfo;
