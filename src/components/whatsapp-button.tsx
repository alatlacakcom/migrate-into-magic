"use client";

import { MessageCircle } from "lucide-react";
import { config } from "@/lib/config";

export default function WhatsAppButton() {
  const whatsappLink = config.whatsapp.link();

  return (
    <>
      {/* Animated Background Pulse */}
      <div className="fixed bottom-6 right-6 z-30 w-16 h-16 rounded-full bg-green-500/20 animate-pulse"></div>
      
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 sm:gap-3 px-3 sm:px-6 py-3 sm:py-4 bg-white dark:bg-slate-900 rounded-full shadow-lg dark:shadow-xl dark:shadow-green-500/50 transition-all duration-300 hover:scale-110 border-2 border-green-500/50 dark:border-green-500/70 group hover:shadow-2xl hover:shadow-green-500/50 cursor-pointer"
        aria-label="Hubungi kami via WhatsApp"
      >
        {/* Animated Badge */}
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold animate-bounce">
          !
        </div>

        {/* Icon with Animation */}
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 group-hover:from-green-500 group-hover:to-green-700 transition-all duration-300 group-hover:rotate-12 shadow-lg flex-shrink-0">
          <MessageCircle className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
        </div>

        {/* Text with Pulse Animation */}
        <div className="flex flex-col gap-0">
          <span className="font-bold text-xs sm:text-sm text-gray-900 dark:text-white whitespace-nowrap">
            Butuh bantuan?
          </span>
          <span className="text-xs text-green-600 dark:text-green-400 font-semibold">
            {config.whatsapp.phoneDisplay}
          </span>
        </div>

        {/* Floating Animation */}
        <style>{`
          @keyframes float {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-8px);
            }
          }
          a:hover {
            animation: float 2s ease-in-out infinite;
          }
        `}</style>
      </a>
    </>
  );
}

