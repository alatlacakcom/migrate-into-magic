import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";
import { AnimatedGridPattern } from "./ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { config } from "@/lib/config";
import Link from "@/shims/next-link";

export default function CTABanner() {
  return (
    <div className="px-6">
      <div className="dark:border relative overflow-hidden my-20 w-full dark bg-background text-foreground max-w-(--breakpoint-lg) mx-auto rounded-2xl py-10 md:py-16 px-6 md:px-14">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.1}
          duration={3}
          className={cn(
            "[mask-image:radial-gradient(400px_circle_at_right,white,rgba(255,255,255,0.6),transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12"
          )}
        />
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.1}
          duration={3}
          className={cn(
            "[mask-image:radial-gradient(400px_circle_at_top_left,white,rgba(255,255,255,0.6),transparent)]",
            "inset-x-0 inset-y-0 h-[200%] skew-y-12"
          )}
        />
        <div className="relative z-0 flex flex-col gap-3">
          <h2 className="text-3xl md:text-4xl font-semibold">
            Mulai cek nomor HLR sekarang 
          </h2>
          <p className="mt-2 text-base md:text-lg">
            Dapatkan informasi asal operator dan perkiraan lokasi registrasi SIM.
            Transparan, cepat, dan ramah privasi.
          </p>
        </div>
        <div className="relative z-0 mt-14 flex flex-col sm:flex-row gap-4">
          <Button size="lg" asChild>
            <Link href="https://track.alatlacak.com">
              Mulai Cek Lokasi <ArrowUpRight className="h-5! w-5!" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href={config.whatsapp.link("Saya ingin menghubungi AlatLacak.com")}>
              Hubungi Kami <MessageCircle className="h-5! w-5!" />
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
