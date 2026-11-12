/**
 * Domain modelleri.
 * Bu tipler, ileride admin paneli / Headless CMS'ten gelecek JSON şemasıyla
 * birebir eşleşecek şekilde tasarlanmıştır. UI bileşenleri yalnızca bu tiplere bağımlıdır.
 */

export interface ImageAsset {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface SeoMeta {
  title: string;
  description: string;
  image?: string;
  keywords?: string[];
}

export interface NavItem {
  label: string;
  path: string;
}

export interface SocialLink {
  platform: 'instagram' | 'youtube' | 'whatsapp' | 'pinterest';
  url: string;
  label: string;
}

export interface SiteSettings {
  brandName: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  navigation: NavItem[];
  socials: SocialLink[];
  hero: HeroContent;
}

export interface HeroContent {
  eyebrow: string;
  titleStart: string;
  titleAccent: string;
  titleEnd: string;
  videoUrl: string;
  poster: string;
  primaryCta: { label: string; path: string };
  secondaryCta: { label: string; path: string };
}

export type PortfolioCategory = 'dugun' | 'dis-cekim' | 'klip' | 'nisan' | 'save-the-date' | 'hikaye';

export interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  couple: string;
  location: string;
  date?: string;
  category: PortfolioCategory;
  cover: ImageAsset;
  featured?: boolean;
  videoUrl?: string;
  description?: string;
  /** Çiftin çekimine ait detay fotoğrafları (film şeridi ve modal için) */
  gallery?: ImageAsset[];
}

export interface ServicePackage {
  id: string;
  name: string;
  price: number;
  currency: 'TL' | 'USD' | 'EUR';
  subtitle: string;
  image: ImageAsset;
  features: string[];
  highlighted?: boolean;
  order: number;
}

export interface VenueFeature {
  id: string;
  title: string;
  image: ImageAsset;
}

export interface Venue {
  id: string;
  slug: string;
  name: string;
  eyebrow: string;
  /** Başlıktaki vurgulu kelimeler `*kelime*` şeklinde işaretlenir. */
  headline: string;
  description: string;
  location: string;
  cover: ImageAsset;
  features: VenueFeature[];
  gallery: ImageAsset[];
}

export interface Client {
  id: string;
  name: string;
  logoUrl?: string;
  /** Logo yoksa tipografik wordmark stili */
  style?: 'serif' | 'sans' | 'spaced' | 'script' | 'bold';
}

export interface Testimonial {
  id: string;
  couple: string;
  quote: string;
  date: string;
  image: ImageAsset;
}

export interface Story {
  id: string;
  title: string;
  subtitle: string;
  image: ImageAsset;
}

export interface InquiryPayload {
  fullName: string;
  email: string;
  phone: string;
  eventDate: string;
  packageId?: string;
  message: string;
}

/** Admin paneli için veri ekleme/güncelleme arayüzleri */
export interface PortfolioCreateInput extends Omit<PortfolioItem, 'id' | 'slug'> {
  slug?: string;
}
