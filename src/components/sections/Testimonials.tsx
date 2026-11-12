import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Testimonial } from '@/types/content';
import { SectionHeading } from '@/components/common/SectionHeading';

export function Testimonials({ items }: { items: Testimonial[] }) {
  const [active, setActive] = useState(0);
  if (!items.length) return null;
  const t = items[active];

  return (
    <section className="section testimonials" aria-labelledby="testimonials-heading">
      <div className="container container--narrow">
        <SectionHeading eyebrow="Çiftlerimiz Anlatıyor" title="Sözleri *bizim* için en güzel kare" />
        <AnimatePresence mode="wait">
          <motion.figure
            key={t.id}
            className="testimonial"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
          >
            <blockquote>“{t.quote}”</blockquote>
            <figcaption>
              <img src={t.image.src} alt={t.image.alt} width={56} height={56} loading="lazy" />
              <span>
                <strong>{t.couple}</strong>
                <small>{t.date}</small>
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
        <div className="dots" role="tablist" aria-label="Yorumlar">
          {items.map((it, i) => (
            <button
              key={it.id}
              role="tab"
              aria-selected={i === active}
              aria-label={it.couple}
              className={i === active ? 'is-active' : ''}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
