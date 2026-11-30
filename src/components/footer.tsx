import ThemeSwitcher from "@/components/theme-switcher";
import { WhatsAppIcon } from "@/components/whatsapp-button";
import { config } from "@/lib/config";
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
            <Link href="/" className="flex items-center gap-2" aria-label="AlatLacak.com">
              <img src="/logo.svg" alt="" width={36} height={36} className="h-9 w-9 dark:invert" />
              <span className="text-2xl font-extrabold tracking-tight">AlatLacak.com</span>
            </Link>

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

          <div className="w-full sm:w-auto flex flex-col gap-4">
            <span className="font-semibold">Tampilan & bantuan</span>
            <ThemeSwitcher />
            <a
              href={config.whatsapp.link()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-card-foreground transition-colors hover:bg-accent"
            >
              <WhatsAppIcon className="h-4 w-4 text-whatsapp" />
              Chat WhatsApp
            </a>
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
