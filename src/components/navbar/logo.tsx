export const Logo = () => (
  <a href="/" className="flex items-center gap-2" aria-label="AlatLacak.com beranda">
    <img src="/logo.svg" alt="" width={40} height={40} className="h-9 w-9 xs:h-10 xs:w-10 dark:invert" />
    <span className="hidden sm:block text-xl font-bold tracking-tight text-foreground">
      AlatLacak.com
    </span>
  </a>
);
