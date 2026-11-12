import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { HeroContent } from '@/types/content';

const ease = [0.22, 1, 0.36, 1] as const;

/** 
 * Hero Bölümü:
 * Kullanıcının yüklediği sinematik hero-video arka planda akıcı döngüsel oynar.
 * Sayfa aşağı kaydırıldıkça (scroll-driven) video zarifçe kararır ve içerik yukarı doğru süzülür.
 */
export function Hero({ content }: { content: HeroContent }) {
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.load();
      video.muted = true;
      video.play().catch(() => {
        // Otomatik oynatma kısıtlaması durumunda sessizce yakalanır
      });
    }
  }, [content.videoUrl]);

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.65], [0, -70]);

  return (
    <section ref={ref} className="hero" aria-labelledby="hero-title">
      <motion.div className="hero__media" style={{ y }}>
        {videoFailed ? (
          <img className="hero__poster kenburns" src={content.poster} alt="" aria-hidden="true" />
        ) : (
          <video
            ref={videoRef}
            key={content.videoUrl}
            className="hero__video"
            src={content.videoUrl}
            poster={content.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            onError={() => setVideoFailed(true)}
          />
        )}
      </motion.div>
      <div className="hero__overlay" />

      <motion.div className="container hero__content" style={{ opacity: contentOpacity, y: contentY }}>
        <motion.p className="eyebrow eyebrow--light" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.9, ease }}>
          {content.eyebrow}
        </motion.p>
        <h1 id="hero-title" className="hero__title">
          {[content.titleStart, content.titleAccent, content.titleEnd].map((word, i) => (
            <span className="hero__word-mask" key={i}>
              <motion.span
                className={i === 1 ? 'hero__accent' : undefined}
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ delay: 0.5 + i * 0.15, duration: 1.0, ease }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div className="hero__actions" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.8, ease }}>
          <Link to={content.primaryCta.path} className="btn btn--outline-light">
            {content.primaryCta.label}
          </Link>
          <Link to={content.secondaryCta.path} className="link-arrow link-arrow--light">
            {content.secondaryCta.label} <span aria-hidden="true">→</span>
          </Link>
        </motion.div>
      </motion.div>

      <motion.div className="hero__scroll" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }} aria-hidden="true">
        <span>Kaydır</span>
        <i />
      </motion.div>
    </section>
  );
}
