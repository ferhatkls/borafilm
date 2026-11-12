/**
 * Optimize edilmiş görsel URL yardımcısı.
 * Çözünürlük, WebP sıkıştırma ve otomatik kalite ile anında yüklenir.
 */
export const unsplash = (id: string, w = 1200, q = 75) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}&fm=webp`;

/**
 * Responsive `srcSet` üretir.
 * Tarayıcının ekran genişliğine göre en uygun küçük boyutlu görseli indirmesini sağlar.
 */
export const unsplashSrcSet = (src: string) => {
  if (!src.includes('images.unsplash.com')) return undefined;
  return [400, 700, 1000, 1400]
    .map((w) => `${src.replace(/w=\d+/, `w=${w}`)} ${w}w`)
    .join(', ');
};

export const formatPrice = (value: number, currency: string) =>
  `${new Intl.NumberFormat('tr-TR').format(value)} ${currency}`;

export const cx = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(' ');
