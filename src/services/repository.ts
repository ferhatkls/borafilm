import type {
  Client,
  InquiryPayload,
  PortfolioItem,
  ServicePackage,
  SiteSettings,
  Story,
  Testimonial,
  Venue,
} from '@/types/content';

/**
 * Repository sözleşmesi.
 * UI katmanı yalnızca bu soyut arayüzü bilir; verinin mock, REST, GraphQL
 * veya bir Headless CMS / Admin Panelinden gelmesi bileşenleri etkilemez.
 */
export interface ContentRepository {
  getSiteSettings(): Promise<SiteSettings>;
  getPortfolio(): Promise<PortfolioItem[]>;
  getPortfolioItem(slug: string): Promise<PortfolioItem | null>;
  getPackages(): Promise<ServicePackage[]>;
  getVenues(): Promise<Venue[]>;
  getVenueBySlug(slug: string): Promise<Venue | null>;
  getClients(): Promise<Client[]>;
  getTestimonials(): Promise<Testimonial[]>;
  getStories(): Promise<Story[]>;
  submitInquiry(payload: InquiryPayload): Promise<{ ok: boolean }>;

  // Gelecekteki Admin Paneli Yönetim Metotları (CRUD Hazırlığı)
  savePortfolioItem?(item: Partial<PortfolioItem>): Promise<PortfolioItem>;
  deletePortfolioItem?(id: string): Promise<{ ok: boolean }>;
  updateSettings?(settings: Partial<SiteSettings>): Promise<SiteSettings>;
}
