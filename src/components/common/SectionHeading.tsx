import { Fragment } from 'react';
import { Reveal } from './Reveal';
import { cx } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  as?: 'h1' | 'h2';
  className?: string;
}

/** `*kelime*` söz dizimini vurgulu <em>'e çevirir (CMS'ten zengin metin girişi için). */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*[^*]+\*)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('*') && p.endsWith('*') ? <em key={i}>{p.slice(1, -1)}</em> : <Fragment key={i}>{p}</Fragment>,
      )}
    </>
  );
}

export function SectionHeading({ eyebrow, title, subtitle, align = 'center', as = 'h2', className }: SectionHeadingProps) {
  const H = as;
  return (
    <Reveal className={cx('section-heading', `section-heading--${align}`, className)}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <H className="section-heading__title">
        <RichText text={title} />
      </H>
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
    </Reveal>
  );
}
