import { siWhatsapp } from "simple-icons";
import { config } from "@/lib/config";

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d={siWhatsapp.path} />
    </svg>
  );
}

export default function WhatsAppButton() {
  return (
    <a
      href={config.whatsapp.link()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hubungi kami via WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full border border-border bg-card py-2 pl-2 pr-2 text-card-foreground shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl sm:pr-5"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground">
        <WhatsAppIcon className="h-5 w-5" />
      </span>
      <span className="hidden flex-col leading-tight sm:flex">
        <span className="text-sm font-semibold">Butuh bantuan?</span>
        <span className="text-xs text-muted-foreground">Chat via WhatsApp</span>
      </span>
    </a>
  );
}
