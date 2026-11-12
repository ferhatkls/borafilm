import type { ContentRepository } from './repository';
import * as mock from '@/data/mock';

const delay = <T,>(data: T, ms = 50) => new Promise<T>((r) => setTimeout(() => r(data), ms));

export const mockRepository: ContentRepository = {
  getSiteSettings: () => delay(mock.siteSettings, 0),
  getPortfolio: () => delay(mock.portfolio, 30),
  getPortfolioItem: (slug) => delay(mock.portfolio.find((p) => p.slug === slug) ?? null, 30),
  getPackages: () => delay([...mock.packages].sort((a, b) => a.order - b.order), 30),
  getVenues: () => delay(mock.venues, 30),
  getVenueBySlug: (slug) => delay(mock.venues.find((v) => v.slug === slug) ?? null, 30),
  getClients: () => delay(mock.clients, 30),
  getTestimonials: () => delay(mock.testimonials, 30),
  getStories: () => delay(mock.stories, 30),
  submitInquiry: (payload) => {
    console.info('[mock] inquiry submitted:', payload);
    return delay({ ok: true }, 400);
  },
};
