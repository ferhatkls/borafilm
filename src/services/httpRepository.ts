import type { ContentRepository } from './repository';

/**
 * REST adaptörü – admin paneli hazır olduğunda `VITE_API_URL` tanımlanır.
 * Beklenen REST uç noktaları:
 *   GET    /settings            GET    /portfolio        GET    /portfolio/:slug
 *   POST   /portfolio           DELETE /portfolio/:id
 *   GET    /packages            GET    /venues           GET    /venues/:slug
 *   GET    /clients             GET    /testimonials     GET    /stories
 *   POST   /inquiries
 */
export const createHttpRepository = (baseUrl: string): ContentRepository => {
  const request = async <T,>(path: string, init?: RequestInit): Promise<T> => {
    const res = await fetch(`${baseUrl.replace(/\/$/, '')}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...init,
    });
    if (!res.ok) throw new Error(`API ${res.status}: ${path}`);
    return res.json() as Promise<T>;
  };

  return {
    getSiteSettings: () => request('/settings'),
    getPortfolio: () => request('/portfolio'),
    getPortfolioItem: (slug) => request(`/portfolio/${encodeURIComponent(slug)}`),
    getPackages: () => request('/packages'),
    getVenues: () => request('/venues'),
    getVenueBySlug: async (slug) => {
      try {
        return await request(`/venues/${encodeURIComponent(slug)}`);
      } catch {
        return null;
      }
    },
    getClients: () => request('/clients'),
    getTestimonials: () => request('/testimonials'),
    getStories: () => request('/stories'),
    submitInquiry: (payload) =>
      request('/inquiries', { method: 'POST', body: JSON.stringify(payload) }),
    savePortfolioItem: (item) =>
      request('/portfolio', {
        method: item.id ? 'PUT' : 'POST',
        body: JSON.stringify(item),
      }),
    deletePortfolioItem: (id) =>
      request(`/portfolio/${encodeURIComponent(id)}`, { method: 'DELETE' }),
    updateSettings: (settings) =>
      request('/settings', { method: 'PATCH', body: JSON.stringify(settings) }),
  };
};
