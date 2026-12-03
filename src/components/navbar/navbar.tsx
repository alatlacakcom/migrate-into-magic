"use client";

import { Button } from "@/components/ui/button";
import { Logo } from "./logo";
import { NavMenu } from "./nav-menu";
import { NavigationSheet } from "./navigation-sheet";
import { useState, useEffect } from "react";

interface NavbarProps {
  variant?: "fixed" | "absolute";
}

const Navbar = ({ variant = "fixed" }: NavbarProps) => {
  const [isVisible, setIsVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const positionClass = variant === "fixed" ? "fixed" : "absolute";

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 40);

      if (currentScrollY < 100) {
        // Show navbar at the top
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY) {
        // Scrolling down - hide navbar
        setIsVisible(false);
      } else {
        // Scrolling up - show navbar
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, variant]);

  return (
    <nav
      inert={!isVisible}
      aria-label="Navigasi utama"
      className={`${positionClass} z-50 top-6 inset-x-4 h-14 xs:h-16 bg-background/50 backdrop-blur-xs border-[2px] border-gray-200 dark:border-blue-500/60 dark:shadow-blue-500/20 dark:shadow-lg ${
        scrolled ? "max-w-(--breakpoint-lg)" : "max-w-(--breakpoint-xl)"
      } mx-auto rounded-full transition-all duration-300 ${
        isVisible ? "translate-y-0 opacity-100" : "-translate-y-20 opacity-0 pointer-events-none"
      }`}
    >
      <div className="h-full flex items-center justify-between mx-auto px-4">
        <Logo />

        {/* Desktop Menu */}
        <NavMenu className="hidden md:block" />

        <div className="flex items-center gap-3">
          {/* <Button 
            variant="outline" 
            className="hidden sm:inline-flex"
            aria-label="Masuk ke akun"
          >
            Masuk
          </Button> */}
          <Button
            asChild
            className="hidden md:inline-flex"
            aria-label="Mulai cek nomor"
          >
            <a href="https://track.alatlacak.com">
              Lacak Lokasi
            </a>
          </Button>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <NavigationSheet />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
