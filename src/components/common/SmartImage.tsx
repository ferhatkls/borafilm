import { useState, type ImgHTMLAttributes } from 'react';
import type { ImageAsset } from '@/types/content';
import { cx, unsplashSrcSet } from '@/lib/utils';

interface SmartImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> {
  image: ImageAsset;
  priority?: boolean;
  sizes?: string;
}

/** 
 * Ultra hızlı SmartImage bileşeni:
 * - Tarayıcının yerel decoding="async" ve fetchpriority özelliklerini kullanır.
 * - Yükleme anında lag olmaması için görsel başlangıçtan itibaren görünürdür, yüklendiğinde netleşir.
 * - Responsive srcSet ile sadece gereken boyutu indirir.
 */
export function SmartImage({ image, priority, sizes = '100vw', className, ...rest }: SmartImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <img
      src={image.src}
      srcSet={unsplashSrcSet(image.src)}
      sizes={sizes}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      {...({ fetchpriority: priority ? 'high' : 'auto' } as Record<string, string>)}
      onLoad={() => setLoaded(true)}
      className={cx('smart-img', loaded && 'is-loaded', className)}
      {...rest}
    />
  );
}
