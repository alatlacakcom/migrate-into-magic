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
      "Coba kalau bisa akurat, pasti bagus banget, aplikasi berupa web cek posisi lokasi HLR Lookup sangat intuitif dan mudah digunakan, tidak seperti yang lain.",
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
    name: "Hasan Basri",
    designation: "Sopir Truk",
    number: "0852****1109",
    testimonial:
      "Saya sering dapet panggilan gak dikenal. Pake web ini bisa tau paling gak dari provinsi mana. Simpel dan ringan, gak bikin pusing.",
    avatar: "https://randomuser.me/api/portraits/men/17.jpg",
  },
  {
    id: 6,
    name: "Hendrik",
    designation: "Petugas Keamanan",
    number: "0822****4149",
    testimonial:
      "Saya coba buat cek nomor penipu yang nelpon istri saya. Ternyata dari luar kota, jadi bisa langsung waspada. Web-nya beneran berguna.",
    avatar: "https://randomuser.me/api/portraits/men/23.jpg",
  },
];

// Split testimonials into two halves for different marquee directions
const testimonialsFirst = testimonials.slice(0, 3);
const testimonialsSecond = testimonials.slice(3);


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
