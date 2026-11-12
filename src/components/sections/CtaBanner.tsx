import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { unsplash } from '@/lib/utils';

/** Sayfa sonu çağrı alanı – scroll ile genişleyen görsel maskesi. */
export function CtaBanner() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const clip = useTransform(scrollYProgress, [0, 1], ['inset(12% 14% 12% 14% round 24px)', 'inset(0% 0% 0% 0% round 0px)']);

  return (
    <section ref={ref} className="cta" aria-labelledby="cta-title">
      <motion.div className="cta__media" style={{ clipPath: clip }}>
        <img src={unsplash('1469371670807-013ccf25f16a', 1920)} alt="" aria-hidden="true" loading="lazy" />
        <div className="cta__overlay" />
      </motion.div>
      <div className="container cta__content">
        <p className="eyebrow eyebrow--light">2027 Takvimi Açıldı</p>
        <h2 id="cta-title" className="display display--light">
          Hikayenizi birlikte <em>yazalım.</em>
        </h2>
        <Link to="/iletisim" className="btn btn--light">
          Tarihinizi Ayırtın
        </Link>
      </div>
    </section>
  );
}
