import {
  Blocks,
  Bot,
  ChartPie,
  Film,
  MessageCircle,
  Settings2,
} from "lucide-react";
import React from "react";

const features = [
  {
    icon: Settings2,
    title: "Pencarian Cepat & Akurat",
    description:
      "Masukkan nomor, sistem menormalkan format otomatis dan menampilkan hasil dalam hitungan detik.",
  },
  {
    icon: Blocks,
    title: "Sumber Data HLR",
    description:
      "Informasi berdasarkan HLR operator untuk perkiraan lokasi registrasi kartu SIM.",
  },
  {
    icon: Bot,
    title: "Deteksi Provider Otomatis",
    description:
      "Kenali asal operator (Telkomsel, XL, Indosat, Axis) dari prefix nomor.",
  },
  {
    icon: Film,
    title: "Format Nomor Fleksibel",
    description:
      "Dukungan 08xxxx, 62xxxx, hingga +62xxxx—termasuk format WhatsApp dengan tanda hubung.",
  },
  {
    icon: ChartPie,
    title: "Kegunaan untuk Bisnis",
    description:
      "Validasi data pelanggan, analisis asal operator, dan verifikasi nomor secara cepat.",
  },
  {
    icon: MessageCircle,
    title: "Penjelasan Transparan",
    description:
      "Hasil menampilkan perkiraan lokasi HLR, bukan lokasi GPS real-time.",
  },
];

const Features = () => {
  return (
    <div id="features" className="w-full py-12 xs:py-20 px-6">
      <h2 className="text-3xl xs:text-4xl sm:text-5xl font-bold tracking-tight text-center">
        Keunggulan Layanan Kami
      </h2>
      <div className="w-full max-w-(--breakpoint-lg) mx-auto mt-10 sm:mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="flex flex-col bg-background border rounded-xl py-6 px-5"
          >
            <div className="mb-3 h-10 w-10 flex items-center justify-center bg-muted rounded-full">
              <feature.icon className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold">{feature.title}</h3>
            <p className="mt-1 text-foreground/80 text-[15px]">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Features;
