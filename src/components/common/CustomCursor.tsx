import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Yeni Kompakt & Akıcı Özel İmleç:
 * - pointer-events kesinlikle devre dışıdır (tıklamaları, form girişlerini veya seçimleri ASLA engellemez).
 * - Zarif, küçük ve modern: 6px merkez nokta + 22px mikro altın/şampanya dış halka.
 * - Linkler veya butonlar üzerindeyken hafifçe açılır (34px), kullanıcıyı yormaz ve görüşü kapatmaz.
 * - Dokunmatik cihazlarda ve prefers-reduced-motion açıkken otomatik render edilmez.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Akıcı ve gecikmesiz takip için optimize yay değerleri
  const springX = useSpring(mouseX, { stiffness: 450, damping: 32, mass: 0.2 });
  const springY = useSpring(mouseY, { stiffness: 450, damping: 32, mass: 0.2 });

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setEnabled(fine && !reduced);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const onPointerMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const onPointerOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest('a, button, [role="button"], input, textarea, select, [data-cursor="hover"]');
      setIsHovered(!!interactive);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerover', onPointerOver, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerover', onPointerOver);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div className="cursor-layer" aria-hidden="true">
      {/* Yumuşak yaylı dış halka */}
      <motion.div
        className="cursor-ring"
        style={{
          x: springX,
          y: springY,
        }}
        animate={{
          width: isHovered ? 34 : 22,
          height: isHovered ? 34 : 22,
          borderColor: isHovered ? 'rgba(176, 141, 87, 0.9)' : 'rgba(176, 141, 87, 0.45)',
          backgroundColor: isHovered ? 'rgba(217, 195, 160, 0.15)' : 'rgba(217, 195, 160, 0)',
        }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
      />
      {/* Anlık merkez nokta */}
      <motion.div
        className="cursor-dot"
        style={{
          x: mouseX,
          y: mouseY,
        }}
        animate={{
          scale: isHovered ? 1.3 : 1,
          backgroundColor: isHovered ? '#b08d57' : '#1f1d1b',
        }}
        transition={{ duration: 0.15 }}
      />
    </div>
  );
}
