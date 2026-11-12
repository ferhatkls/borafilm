import type { ContentRepository } from './repository';
import { mockRepository } from './mockRepository';
import { createHttpRepository } from './httpRepository';

const apiUrl = import.meta.env.VITE_API_URL as string | undefined;

/** Uygulamanın tek veri giriş noktası. */
export const contentService: ContentRepository = apiUrl
  ? createHttpRepository(apiUrl)
  : mockRepository;

export type { ContentRepository };
