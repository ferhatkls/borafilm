# Bora Film — Düğün Fotoğrafçısı Web Sitesi (Demo)

React 18 + TypeScript + Vite · React Router (çok sayfalı) · Framer Motion · react-helmet-async

## Kurulum

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # tip kontrolü + production build
npm run preview
```

## Klasör Mimarisi

```
src/
├── types/content.ts          # Domain modelleri (CMS/admin API sözleşmesi)
├── data/mock.ts              # Mock içerik (admin paneli gelince kaldırılır)
├── services/
│   ├── repository.ts         # ContentRepository arayüzü
│   ├── mockRepository.ts     # Mock adaptör
│   ├── httpRepository.ts     # REST adaptör (VITE_API_URL)
│   └── index.ts              # Ortama göre adaptör seçimi
├── hooks/useContent.ts       # Veri çekme hook'u
├── context/SiteSettingsContext.tsx  # Menü, iletişim, hero ayarları
├── components/
│   ├── common/               # Seo, CustomCursor, Reveal, SmartImage, PageHero ...
│   ├── layout/               # Header, Footer, Layout
│   └── sections/             # Hero, StoryScroller, FeaturedSlider, VenueShowcase,
│                             # PackagesGrid, ClientsMarquee, Testimonials, CtaBanner
├── pages/                    # Route bazlı sayfalar (lazy-load)
├── router/index.tsx          # Route tanımları
└── styles/global.css         # Tasarım sistemi
```

## Admin Paneline Geçiş

1. `.env` dosyasında `VITE_API_URL=https://api.ornek.com` tanımlayın.
2. API, `src/types/content.ts` içindeki şemalarla aynı JSON'u döndürmeli
   (uç noktalar `src/services/httpRepository.ts` içinde listelenmiştir).
3. UI bileşenlerinde hiçbir değişiklik gerekmez.

Başlıklarda vurgulu kelimeler için CMS'te `*kelime*` söz dizimi kullanılabilir.
Referanslarda `logoUrl` girildiğinde tipografik wordmark yerine logo görseli gösterilir.

## SEO

- Sayfa bazlı `<Seo>` bileşeni: title, description, canonical, Open Graph, Twitter Card, JSON-LD
- Semantic HTML (`header`, `main`, `section`, `article`, `footer`, `address`)
- `public/robots.txt`, `public/sitemap.xml`
- Route bazlı code-splitting, lazy görseller, responsive `srcSet`

> Tam SSR/SSG gerekirse aynı bileşenler Vite SSR, `vite-react-ssg` veya Next.js'e taşınabilir.

## Notlar

- Görseller Unsplash, videolar Mixkit kaynaklı telifsiz placeholder'lardır.
- Özel imleç dokunmatik cihazlarda ve `prefers-reduced-motion` açıkken otomatik devre dışı kalır.
