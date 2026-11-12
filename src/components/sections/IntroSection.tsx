import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { ImageAsset } from '@/types/content';
import { SmartImage } from '@/components/common/SmartImage';
import { Reveal } from '@/components/common/Reveal';

interface IntroProps {
  images: [ImageAsset, ImageAsset];
}

/** Marka manifestosu – iki görsel farklı hızlarda parallax ile kayar. */
export function IntroSection({ images }: IntroProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y1 = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-40, 120]);

  return (
    <section ref={ref} className="section intro" aria-labelledby="intro-title">
      <div className="container intro__grid">
        <div className="intro__text">
          <Reveal>
            <p className="eyebrow">Hikayemiz</p>
            <h2 id="intro-title" className="display">
              Anı değil, <em>hissi</em> fotoğraflıyoruz.
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="lead">
              On yılı aşkın tecrübemizle düğün gününüzü kurgusuz, doğal ve sinematik bir dille belgeliyoruz.
              Işığı, dokuyu ve aranızdaki sessiz bakışmaları; yıllar sonra bile aynı heyecanla izleyeceğiniz
              zamansız karelere dönüştürüyoruz.
            </p>
            <Link to="/hakkimizda" className="link-arrow">
              Bizi tanıyın <span aria-hidden="true">→</span>
            </Link>
          </Reveal>
          <dl className="stats">
            {[
              ['650+', 'Mutlu Çift'],
              ['12', 'Yıllık Deneyim'],
              ['40+', 'Özel Mekan'],
            ].map(([n, l], i) => (
              <Reveal key={l} delay={0.2 + i * 0.1} className="stats__item">
                <dt>{l}</dt>
                <dd>{n}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
        <div className="intro__media">
          <motion.figure className="intro__img intro__img--a" style={{ y: y1 }} data-cursor="view">
            <SmartImage image={images[0]} sizes="(max-width: 900px) 70vw, 30vw" />
          </motion.figure>
          <motion.figure className="intro__img intro__img--b" style={{ y: y2 }} data-cursor="view">
            <SmartImage image={images[1]} sizes="(max-width: 900px) 50vw, 22vw" />
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
