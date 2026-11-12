import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import type { Story } from '@/types/content';
import { SmartImage } from '@/components/common/SmartImage';

/**
 * Scroll-driven yatay slider:
 * Dikey kaydırma, sticky bir sahnede yatay harekete dönüştürülür.
 */
export function StoryScroller({ stories }: { stories: Story[] }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], ['0%', `-${((stories.length - 1) / (stories.length + 0.6)) * 100}%`]);
  const progress = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section ref={ref} className="story" style={{ height: `${stories.length * 80}vh` }} aria-labelledby="story-title">
      <div className="story__sticky">
        <header className="container story__header">
          <p className="eyebrow eyebrow--light">Bir Günün Hikayesi</p>
          <h2 id="story-title" className="display display--light">
            Sabahın ilk ışığından <em>son dansa</em>
          </h2>
        </header>
        <motion.ol className="story__track" style={{ x }}>
          {stories.map((s, i) => (
            <StoryCard key={s.id} story={s} index={i} progress={scrollYProgress} total={stories.length} />
          ))}
        </motion.ol>
        <div className="container story__progress" aria-hidden="true">
          <motion.span style={{ width: progress }} />
        </div>
      </div>
    </section>
  );
}

function StoryCard({ story, index, progress, total }: { story: Story; index: number; progress: MotionValue<number>; total: number }) {
  const center = index / (total - 1);
  const scale = useTransform(progress, [center - 0.35, center, center + 0.35], [0.88, 1, 0.88]);
  const imgX = useTransform(progress, [center - 0.5, center + 0.5], ['-12%', '12%']);

  return (
    <motion.li className="story__card" style={{ scale }} data-cursor="view" data-cursor-label="Hikaye">
      <div className="story__img">
        <motion.div style={{ x: imgX }} className="story__img-inner">
          <SmartImage image={story.image} sizes="(max-width: 900px) 80vw, 45vw" />
        </motion.div>
      </div>
      <div className="story__caption">
        <span className="story__index">{String(index + 1).padStart(2, '0')}</span>
        <h3>{story.title}</h3>
        <p>{story.subtitle}</p>
      </div>
    </motion.li>
  );
}
