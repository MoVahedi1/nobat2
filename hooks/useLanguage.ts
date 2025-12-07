'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';

export function useLanguage() {
  const [currentLocale, setCurrentLocale] = useState('fa');
  const t = useTranslations();
  const router = useRouter();
  const pathname = usePathname();

  const switchLanguage = (locale: string) => {
    setCurrentLocale(locale);
    
    const newPath = pathname.replace(/^\/[^\/]+/, `/${locale}`);
    router.push(newPath);
  };

  const isRTL = currentLocale === 'fa';

  return {
    currentLocale,
    switchLanguage,
    isRTL,
    t,
  };
}