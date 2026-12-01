import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import Marquee from "@/components/ui/marquee";
import Link from "@/shims/next-link";
import React, { type ComponentProps } from "react";

const testimonials = [
  {
    id: 1,
    name: "Hartono Simanjuntak",
    designation: "Petani Kopi",
    number: "0812****3921",
    testimonial:
      "Sayang, tidak bisa buat buat ponsel yang hilang. Kalau bisa keren sih. Tapi untuk cek HLR nomor Indonesia sudah sangat membantu, minimal tahu dari daerah mana asalnya.",
    avatar: "https://randomuser.me/api/portraits/men/11.jpg",
  },
  {
    id: 2,
    name: "Sulastri Wulandari",
    designation: "Ibu Rumah Tangga",
    number: "0857****2143",
    testimonial:
      "Iseng buat memastikan lokasi 'kasar' dari penipu, setidaknya saya tahu posisi lokasi provinsi. Web cek HLR nomor HP ini lumayan membantu banget buat orang awam seperti saya.",
    avatar: "https://randomuser.me/api/portraits/women/12.jpg",
  },
  {
    id: 3,
    name: "Markus",
    designation: "Guru Honorer",
    number: "0821****7905",
    testimonial:
      "Coba kalau bisa akurat, pasti bagus banget, aplikasi berupa web cek posisi lokasi HLR Lookup sangat intuifif dan mudah digunakan, tidak seperti yang lain.",
    avatar: "https://randomuser.me/api/portraits/men/13.jpg",
  },
  {
    id: 4,
    name: "Nurhayati Alimuddin",
    designation: "Penjual Online",
    number: "0831****6128",
    testimonial:
      "Awalnya bingung apa itu HLR Lookup, ternyata untuk tahu asal nomor HP. Saya pakai buat verifikasi pembeli, dan hasilnya cepat banget.",
    avatar: "https://randomuser.me/api/portraits/women/14.jpg",
  },
  {
    id: 5,
    name: "Ketut Sudiarsa",
    designation: "Montir Motor",
    number: "0819****8342",
    testimonial:
      "Saya bukan orang IT, tapi web ini gampang dipakai. Tinggal masukin nomor, langsung tahu operator dan wilayahnya. Bantu banget buat identifikasi pelanggan.",
    avatar: "https://randomuser.me/api/portraits/men/15.jpg",
  },
  {
    id: 6,
    name: "Maria Theresia Ndolu",
    designation: "Mahasiswa",
    number: "0822****9043",
    testimonial:
      "Cek lokasi HLR nomor ini bikin penasaran, ternyata mudah dan nggak ribet. Cocok buat yang pengen tahu nomor dari mana asalnya.",
    avatar: "https://randomuser.me/api/portraits/women/16.jpg",
  },
  {
    id: 7,
    name: "Hasan Basri",
    designation: "Sopir Truk",
    number: "0852****1109",
    testimonial:
      "Saya sering dapet panggilan gak dikenal. Pake web ini bisa tau paling gak dari provinsi mana. Simpel dan ringan, gak bikin pusing.",
    avatar: "https://randomuser.me/api/portraits/men/17.jpg",
  },
  {
    id: 8,
    name: "Meiske Rumimpunu",
    designation: "Penjahit",
    number: "0813****5534",
    testimonial:
      "Situs cek nomor HP ini bagus buat orang gaptek kayak saya. Gak perlu install aplikasi, cukup buka web, hasil langsung muncul.",
    avatar: "https://randomuser.me/api/portraits/women/18.jpg",
  },
  {
    id: 9,
    name: "Bambang Wicaksono",
    designation: "Satpam",
    number: "0877****2201",
    testimonial:
      "Saya sering diminta cek nomor tidak dikenal. Dengan alat ini, saya tahu dari mana asalnya, lumayan buat jaga-jaga biar gak kena tipu.",
    avatar: "https://randomuser.me/api/portraits/men/19.jpg",
  },
  {
    id: 10,
    name: "Yohana Latuconsina",
    designation: "Guru TK",
    number: "0823****7745",
    testimonial:
      "Fitur cek lokasi nomor HP di web ini sangat membantu, tampilannya jelas dan mudah dibaca. Saya suka karena tidak ada iklan mengganggu.",
    avatar: "https://randomuser.me/api/portraits/women/20.jpg",
  },
  {
    id: 11,
    name: "Teguh Raharjo",
    designation: "Pensiunan PNS",
    number: "0812****6652",
    testimonial:
      "Saya gak ngerti teknologi, tapi web cek HLR Lookup Indonesia ini gampang banget. Anak saya yang ajarin, sekarang malah saya yang sering pakai.",
    avatar: "https://randomuser.me/api/portraits/men/21.jpg",
  },
  {
    id: 12,
    name: "Lilis Kartini",
    designation: "Penjual Pulsa",
    number: "0853****9880",
    testimonial:
      "Saya suka fiturnya, karena bisa tahu operator dengan cepat. Penting buat saya yang sering isi pulsa pelanggan baru.",
    avatar: "https://randomuser.me/api/portraits/women/22.jpg",
  },
  {
    id: 13,
    name: "Hendrik",
    designation: "Petugas Keamanan",
    number: "0822****4149",
    testimonial:
      "Saya coba buat cek nomor penipu yang nelpon istri saya. Ternyata dari luar kota, jadi bisa langsung waspada. Web-nya beneran berguna.",
    avatar: "https://randomuser.me/api/portraits/men/23.jpg",
  },
  {
    id: 14,
    name: "Sri Wahyuni",
    designation: "Karyawan Toko",
    number: "0838****5570",
    testimonial:
      "Web ini membantu banget buat tahu asal nomor. Saya gak paham teknis, tapi tampilannya mudah dimengerti.",
    avatar: "https://randomuser.me/api/portraits/women/24.jpg",
  },
  {
    id: 15,
    name: "Johannes",
    designation: "Petani Sawit",
    number: "0819****3312",
    testimonial:
      "Saya gak pernah pakai aplikasi, tapi ini cukup buka lewat HP dan bisa tahu asal nomor. Sangat praktis buat saya di kampung.",
    avatar: "https://randomuser.me/api/portraits/men/25.jpg",
  },
  {
    id: 16,
    name: "Desy Aruan",
    designation: "Mahasiswi",
    number: "0852****4041",
    testimonial:
      "Cek lokasi HLR Lookup ini ringan banget di HP saya. Cocok buat yang koneksinya lemah tapi tetap butuh hasil cepat.",
    avatar: "https://randomuser.me/api/portraits/women/26.jpg",
  },
  {
    id: 17,
    name: "Eko Saputra",
    designation: "Ojol",
    number: "0813****7715",
    testimonial:
      "Saya sering dapet nomor gak dikenal, pas saya cek di web HLR Lookup, langsung tahu operatornya. Mantap buat jaga keamanan.",
    avatar: "https://randomuser.me/api/portraits/men/27.jpg",
  },
  {
    id: 18,
    name: "Tati",
    designation: "Pemilik Warung",
    number: "0821****2104",
    testimonial:
      "Web ini lumayan bikin saya tahu mana nomor asli mana yang aneh. Jadi gak gampang ketipu kalau ada yang ngaku-ngaku.",
    avatar: "https://randomuser.me/api/portraits/women/28.jpg",
  },
  {
    id: 19,
    name: "Andreas Rumbiak",
    designation: "Nelayan",
    number: "0853****8299",
    testimonial:
      "Saya baru tahu ada cek lokasi nomor kayak gini. Sangat bermanfaat buat tahu asal daerah kalau ada panggilan baru.",
    avatar: "https://randomuser.me/api/portraits/men/29.jpg",
  },
  {
    id: 20,
    name: "Reni Susanti",
    designation: "Penjual Online",
    number: "0831****6022",
    testimonial:
      "Website HLR Lookup ini gampang banget digunakan. Saya gak paham coding tapi langsung ngerti cara pakainya.",
    avatar: "https://randomuser.me/api/portraits/women/30.jpg",
  },
  {
    id: 21,
    name: "Paulus Tukan",
    designation: "Petugas Parkir",
    number: "0812****7436",
    testimonial:
      "Buat orang gaptek kayak saya, web cek HLR ini udah paling pas. Gak ribet dan hasilnya langsung muncul.",
    avatar: "https://randomuser.me/api/portraits/men/31.jpg",
  },
  {
    id: 22,
    name: "Maman",
    designation: "Kasir Minimarket",
    number: "0878****4403",
    testimonial:
      "Saya sering dapat nomor baru dari supplier. Web cek nomor HP ini bantu saya tahu mana nomor yang valid.",
    avatar: "https://randomuser.me/api/portraits/women/32.jpg",
  },
  {
    id: 23,
    name: "Taufik Rahman",
    designation: "Wirausaha",
    number: "0819****9920",
    testimonial:
      "Situs ini saya temukan di Google. Bagus banget buat cari info asal nomor HP Indonesia tanpa ribet. Recommended banget.",
    avatar: "https://randomuser.me/api/portraits/men/33.jpg",
  },
  {
    id: 24,
    name: "Yohana",
    designation: "Pegawai Laundry",
    number: "0838****3327",
    testimonial:
      "Saya gak ngerti istilah HLR, tapi waktu coba ternyata fungsinya buat tahu asal nomor. Web-nya ringan, cocok buat HP jadul.",
    avatar: "https://randomuser.me/api/portraits/women/34.jpg",
  },
  {
    id: 25,
    name: "Firdaus Lubis",
    designation: "Teknisi Elektronik",
    number: "0851****5794",
    testimonial:
      "Tampilannya simpel dan hasilnya cepat. Saya pakai buat cek nomor pelanggan sebelum servis, biar lebih aman dan terpercaya.",
    avatar: "https://randomuser.me/api/portraits/men/35.jpg",
  },
];

// Split testimonials into two halves for different marquee directions
const testimonialsFirst = testimonials.slice(0, 13);
const testimonialsSecond = testimonials.slice(13);


const Testimonials = () => (
  <div id="testimonials" className="flex justify-center items-center py-20">
    <div className="h-full w-full">
      <h2 className="mb-12 text-4xl md:text-5xl font-bold text-center tracking-tight px-6">
        Testimoni Pengguna
      </h2>
      <div className="relative">
        <div className="z-10 absolute left-0 inset-y-0 w-[15%] bg-linear-to-r from-background to-transparent" />
        <div className="z-10 absolute right-0 inset-y-0 w-[15%] bg-linear-to-l from-background to-transparent" />
        <Marquee pauseOnHover className="[--duration:400s]">
          <TestimonialList testimonials={testimonialsFirst} />
        </Marquee>
        <Marquee pauseOnHover reverse className="mt-0 [--duration:400s]">
          <TestimonialList testimonials={testimonialsSecond} />
        </Marquee>
      </div>
    </div>
  </div>
);

const TestimonialList = ({ testimonials: items }: { testimonials: typeof testimonials }) =>
  items.map((testimonial) => (
    <div
      key={testimonial.id}
      className="min-w-96 max-w-sm bg-accent/80 dark:bg-accent/20 rounded-xl p-6"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Avatar>
            <AvatarFallback className="text-xl font-medium bg-primary text-primary-foreground">
              {testimonial.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-lg font-semibold">{testimonial.name}</p>
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{testimonial.number}</p>
          </div>
        </div>
        <Button variant="ghost" size="icon" asChild>
            <Link href="/contact" aria-label="Kontak">
            <MailIcon className="w-4 h-4" />
          </Link>
        </Button>
      </div>
      <p className="mt-5 text-[17px] text-gray-800 dark:text-gray-200">{testimonial.testimonial}</p>
    </div>
  ));

const MailIcon = (props: ComponentProps<"svg">) => (
  <svg
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <title>Message</title>
    <path
      fill="currentColor"
      d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"
    />
  </svg>
);

export default Testimonials;
