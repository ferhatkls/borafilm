import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { ServicePackage } from '@/types/content';
import { formatPrice, cx } from '@/lib/utils';

/** Çekim paketleri kartları (Ekran görüntüsü 2). */
export function PackagesGrid({ packages }: { packages: ServicePackage[] }) {
  return (
    <ul className="packages">
      {packages.map((p, i) => (
        <motion.li
          key={p.id}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ delay: i * 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <article className={cx('package-card', p.highlighted && 'package-card--highlight')} aria-labelledby={`pkg-${p.id}`}>
            {p.highlighted && <span className="package-card__ribbon">En Çok Tercih Edilen</span>}
            <header className="package-card__head">
              <img src={p.image.src} alt="" aria-hidden="true" loading="lazy" />
              <div className="package-card__shade" />
              <div className="package-card__title">
                <h3 id={`pkg-${p.id}`}>{p.name}</h3>
                <p>
                  <strong>{formatPrice(p.price, p.currency)}</strong>
                  <span>/{p.subtitle}</span>
                </p>
              </div>
            </header>
            <ul className="package-card__features">
              {p.features.map((f) => (
                <li key={f}>
                  <span>{f}</span>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </li>
              ))}
            </ul>
            <footer className="package-card__foot">
              <Link to={`/iletisim?paket=${p.id}`} className={cx('btn', p.highlighted ? 'btn--gold' : 'btn--dark', 'btn--block')}>
                Bu Paketi Seç
              </Link>
            </footer>
          </article>
        </motion.li>
      ))}
    </ul>
  );
}
