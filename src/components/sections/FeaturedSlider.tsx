import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import type { PortfolioItem } from '@/types/content';
import { SectionHeading } from '@/components/common/SectionHeading';

const AUTOPLAY_MS = 5500;

/** Otomatik oynayan, sürüklenebilir öne çıkan işler slider'ı. */
export function FeaturedSlider({ items }: { items: PortfolioItem[] }) {
  const [[index, dir], setState] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);

  const go = useCallback(
    (delta: number) => setState(([i]) => [(i + delta + items.length) % items.length, delta]),
    [items.length],
  );

  useEffect(() => {
    if (paused || items.length < 2) return;
    const t = setTimeout(() => go(1), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [index, paused, go, items.length]);

  if (!items.length) return null;
  const item = items[index];

  return (
    <section className="section featured" aria-labelledby="featured-heading">
      <div className="container">
        <SectionHeading eyebrow="Seçili İşler" title="Öne çıkan *hikayeler*" />
        <div
          className="featured__stage"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          aria-roledescription="carousel"
        >
          <AnimatePresence initial={false} custom={dir} mode="popLayout">
            <motion.article
              key={item.id}
              className="featured__slide"
              custom={dir}
              variants={{
                enter: (d: number) => ({ clipPath: d > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' }),
                center: { clipPath: 'inset(0 0% 0 0%)' },
                exit: (d: number) => ({ clipPath: d > 0 ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)', zIndex: 0 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.15}
              onDragEnd={(_, info) => {
                if (info.offset.x < -80) go(1);
                else if (info.offset.x > 80) go(-1);
              }}
              data-cursor="view"
              data-cursor-label="Sürükle"
            >
              <motion.img
                src={item.cover.src}
                alt={item.cover.alt}
                draggable={false}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              />
              <div className="featured__overlay" />
              <div className="featured__caption">
                <motion.p className="eyebrow eyebrow--light" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                  {item.location}
                </motion.p>
                <motion.h3 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
                  {item.couple}
                </motion.h3>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75 }}>
                  {item.title}
                </motion.p>
              </div>
            </motion.article>
          </AnimatePresence>

          <div className="featured__controls">
            <span className="featured__count">
              {String(index + 1).padStart(2, '0')} <i /> {String(items.length).padStart(2, '0')}
            </span>
            <button onClick={() => go(-1)} aria-label="Önceki">←</button>
            <button onClick={() => go(1)} aria-label="Sonraki">→</button>
          </div>
          {!paused && <motion.span key={index} className="featured__timer" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: AUTOPLAY_MS / 1000, ease: 'linear' }} />}
        </div>
        <div className="center mt-lg">
          <Link to="/portfolyo" className="btn btn--dark">
            Tüm Portfolyo
          </Link>
        </div>
      </div>
    </section>
  );
}
