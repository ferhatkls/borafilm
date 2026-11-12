import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import type { SeoMeta } from '@/types/content';
import { useSiteSettings } from '@/context/SiteSettingsContext';

const SITE_URL = import.meta.env.VITE_SITE_URL ?? 'https://www.borafilm.com';
const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=70';

interface SeoProps extends SeoMeta {
  type?: 'website' | 'article';
  jsonLd?: Record<string, unknown>;
  noIndex?: boolean;
}

/** Sayfa bazlı dinamik meta etiketleri, Open Graph, Twitter Card ve JSON-LD. */
export function Seo({ title, description, image, keywords, type = 'website', jsonLd, noIndex }: SeoProps) {
  const { pathname } = useLocation();
  const { brandName } = useSiteSettings();
  const fullTitle = title.includes(brandName) ? title : `${title} | ${brandName}`;
  const url = `${SITE_URL}${pathname}`;
  const img = image ?? DEFAULT_IMAGE;

  return (
    <Helmet prioritizeSeoTags>
      <html lang="tr" />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords.join(', ')} />}
      <link rel="canonical" href={url} />
      {noIndex && <meta name="robots" content="noindex,nofollow" />}

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={brandName} />
      <meta property="og:locale" content="tr_TR" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={img} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={img} />

      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  );
}
