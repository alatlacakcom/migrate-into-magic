'use client';

import { usePathname, useRouter } from "@/shims/next-navigation";
import { Button } from '@/components/ui/button';
import { type Locale, localeFlags } from '@/lib/i18n';

export function LanguageSwitcher() {
  const pathname = usePathname();
  const router = useRouter();

  const toggleLanguage = () => {
    const currentPath = pathname;
    
    // Determine current locale and target locale
    const isCurrentlyEnglish = currentPath.startsWith('/en/');
    const newLocale: Locale = isCurrentlyEnglish ? 'id' : 'en';
    
    // Replace locale in path
    const newPath = currentPath.replace(
      /^\/(id|en)\//,
      `/${newLocale}/`
    );
    
    router.push(newPath);
  };

  // Extract current locale from path
  const currentLocale = pathname.startsWith('/en/') ? 'en' : 'id';
  const currentFlag = localeFlags[currentLocale];
  const otherFlag = localeFlags[currentLocale === 'en' ? 'id' : 'en'];

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleLanguage}
      className="flex items-center gap-2"
      aria-label="Toggle language"
    >
      <span className="text-lg">{currentFlag}</span>
      <span className="text-xs opacity-50">/</span>
      <span className="text-lg">{otherFlag}</span>
    </Button>
  );
}

