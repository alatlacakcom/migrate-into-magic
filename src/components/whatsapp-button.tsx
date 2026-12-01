import { useEffect, useState } from "react";
import { motion } from "motion/react";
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
  // Tampil secara normal; disembunyikan saat berada di area footer.
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0.1 },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.a
      href={config.whatsapp.link()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hubungi kami via WhatsApp"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      initial={{ opacity: 0, y: 24 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`group fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full border border-border bg-card py-2 pl-2 pr-2 text-card-foreground shadow-lg transition-shadow duration-300 hover:shadow-xl sm:pr-5 ${
        visible ? "" : "pointer-events-none"
      }`}
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground">
        <WhatsAppIcon className="h-5 w-5" />
      </span>
      <span className="hidden flex-col leading-tight sm:flex">
        <span className="text-sm font-semibold">Butuh bantuan?</span>
        <span className="text-xs text-muted-foreground">Chat via WhatsApp</span>
      </span>
    </motion.a>
  );
}
