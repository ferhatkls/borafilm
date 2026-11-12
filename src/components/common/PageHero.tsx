import { motion } from 'framer-motion';
import type { ImageAsset } from '@/types/content';
import { SmartImage } from './SmartImage';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
  /** Sayfanın konseptine uygun tek yüksek kaliteli arka plan görseli */
  image: ImageAsset;
}

/**
 * Alt sayfalar için sade, dengeli ve lüks hero alanı.
 * Slider yok — her sayfa kendi konseptine uygun tek bir fotoğrafla açılır.
 */
export function PageHero({ eyebrow, title, description, image }: PageHeroProps) {
  return (
    <section className="page-hero" aria-labelledby="page-title">
      <div className="page-hero__media">
        <SmartImage image={image} priority />
      </div>

      <div className="page-hero__overlay" />

      <div className="container page-hero__content">
        <div className="page-hero__inner">
          <motion.p
            className="eyebrow eyebrow--light"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            {eyebrow}
          </motion.p>
          <motion.h1
            id="page-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            {title}
          </motion.h1>
          {description && (
            <motion.p
              className="page-hero__desc"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
            >
              {description}
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
}
