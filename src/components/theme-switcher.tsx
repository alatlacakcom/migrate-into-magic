import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

// Self-contained theme toggle. The initial `.dark` class is applied by an
// inline script in Layout.astro; this island only reads and updates it.
export default function ThemeSwitcher() {
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    setMounted(true);
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const effectiveDark = mounted ? isDark : true;
  const label = effectiveDark ? "Aktifkan mode terang" : "Aktifkan mode gelap";

  const toggle = () => {
    const next = !effectiveDark;
    document.documentElement.classList.toggle("dark", next);
    document.documentElement.style.colorScheme = next ? "dark" : "light";
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // ignore storage errors (private mode, etc.)
    }
    setIsDark(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-card-foreground transition-colors hover:bg-accent"
    >
      {effectiveDark ? <Sun className="h-5 w-5" aria-hidden="true" /> : <Moon className="h-5 w-5" aria-hidden="true" />}
    </button>
  );
}
