"use client";

import { usePathname } from "@/shims/next-navigation";
import { Navbar } from "@/components/navbar";

export function NavbarWrapper() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  if (isHome) {
    return <Navbar variant="absolute" />;
  }

  return <Navbar variant="fixed" />;
}
