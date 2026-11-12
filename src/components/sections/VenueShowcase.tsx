import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Venue } from '@/types/content';
import { RichText } from '@/components/common/SectionHeading';
import { Reveal } from '@/components/common/Reveal';
import { SmartImage } from '@/components/common/SmartImage';

/**
 * Mekan vitrini:
 * Kullanıcı isteği doğrultusunda video yerine yüksek kaliteli estetik düğün fotoğrafı yerleştirildi.
 * Sağ tarafta ise 2x2 konsept kartları yer alır.
 */
export function VenueShowcase({ venue, showLink = true }: { venue: Venue; showLink?: boolean }) {
  return (
    <section className="section venue-showcase" aria-labelledby={`venue-${venue.id}`}>
      <div className="container">
        <Reveal className="section-heading section-heading--center">
          <p className="eyebrow">{venue.eyebrow}</p>
          <h2 id={`venue-${venue.id}`} className="venue-showcase__title">
            <RichText text={venue.headline} />
          </h2>
        </Reveal>

        <div className="venue-showcase__grid">
          <Reveal className="venue-showcase__main" y={40}>
            <SmartImage
              image={venue.cover}
              sizes="(max-width: 900px) 100vw, 60vw"
              className="venue-showcase__cover-img"
            />
            <div className="venue-showcase__badge">
              <span>{venue.name}</span>
              <small>{venue.location}</small>
            </div>
          </Reveal>

          <ul className="venue-showcase__features">
            {venue.features.map((f, i) => (
              <motion.li
                key={f.id}
                className="feature-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                data-cursor="hover"
              >
                <figure>
                  <div className="feature-card__img">
                    <SmartImage image={f.image} sizes="(max-width: 900px) 50vw, 18vw" />
                  </div>
                  <figcaption>{f.title}</figcaption>
                </figure>
              </motion.li>
            ))}
          </ul>
        </div>

        {showLink && (
          <div className="center mt-lg">
            <Link to={`/mekanlar`} className="link-arrow">
              Tüm Çekim Rotalarını Keşfedin <span aria-hidden="true">→</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
