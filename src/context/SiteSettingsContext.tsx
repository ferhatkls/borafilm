import { createContext, useContext, type ReactNode } from 'react';
import type { SiteSettings } from '@/types/content';
import { siteSettings as fallback } from '@/data/mock';
import { contentService } from '@/services';
import { useContent } from '@/hooks/useContent';

const SiteSettingsContext = createContext<SiteSettings>(fallback);

/** Global site ayarlarını (menü, iletişim, hero) tüm ağaca sağlar. */
export function SiteSettingsProvider({ children }: { children: ReactNode }) {
  const { data } = useContent(() => contentService.getSiteSettings());
  return (
    <SiteSettingsContext.Provider value={data ?? fallback}>{children}</SiteSettingsContext.Provider>
  );
}

export const useSiteSettings = () => useContext(SiteSettingsContext);
