import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  Instagram,
  Github,
  Twitch,
  Twitter,
} from "lucide-react";
import Link from "@/shims/next-link";
import CurrentYear from "@/components/current-year";

const footerLinks = [
  {
    title: "Beranda",
    href: "/",
  },
  {
    title: "Blog",
    href: "/blog",
  },
  {
    title: "Tentang",
    href: "/about",
  },
  {
    title: "Kontak",
    href: "/contact",
  },
  {
    title: "RSS Feed",
    href: "/rss.xml",
  },
  {
    title: "Privacy Policy",
    href: "/privacy-policy",
  },
];

const Footer = () => {
  return (
    <footer className="dark:border-t mt-40 dark bg-background text-foreground">
      <div className="max-w-(--breakpoint-xl) mx-auto">
        <div className="py-12 flex flex-col sm:flex-row items-start justify-between gap-x-8 gap-y-10 px-6 xl:px-0">
          <div>
            {/* Logo */}
            <span
              className="text-3xl font-extrabold bg-gradient-to-t from-black via-gray-500 to-white bg-clip-text text-transparent select-none"
              style={{
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              alatlacak.com
            </span>

            <ul className="mt-6 flex items-center gap-4 flex-wrap">
              {footerLinks.map(({ title, href }) => (
                <li key={title}>
                  <Link
                    href={href}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    {title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Subscribe Newsletter */}
          <div className="max-w-xs w-full">
            <span className="font-semibold">Tetap terhubung</span>
            <form className="mt-6 flex items-center gap-2">
              <Input type="email" placeholder="Masukkan email Anda" />
              <Button>Berlangganan</Button>
            </form>
          </div>
        </div>
        <Separator />
        <div className="py-8 flex flex-col-reverse sm:flex-row items-center justify-between gap-x-2 gap-y-5 px-6 xl:px-0">
          {/* Copyright */}
          <span className="text-muted-foreground text-center sm:text-start">
            &copy; <CurrentYear /> AlatLacak.com. Hak cipta dilindungi.
          </span>

          <div className="flex items-center gap-5 text-muted-foreground">
            <Link href="https://twitter.com/" target="_blank" aria-label="Twitter">
              <Twitter className="h-5 w-5" />
            </Link>
            <Link href="https://www.tiktok.com/" target="_blank" aria-label="TikTok">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
              </svg>
            </Link>
            <Link href="https://instagram.com/" target="_blank" aria-label="Instagram">
              <Instagram className="h-5 w-5" />
            </Link>
            <Link href="https://twitch.tv/" target="_blank" aria-label="Twitch">
              <Twitch className="h-5 w-5" />
            </Link>
            <Link href="https://github.com/" target="_blank" aria-label="Github">
              <Github className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
