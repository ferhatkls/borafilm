import { useMemo, useState, useEffect, useRef, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Seo } from '@/components/common/Seo';
import { PageHero } from '@/components/common/PageHero';
import { SmartImage } from '@/components/common/SmartImage';
import { Reveal } from '@/components/common/Reveal';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { useContent } from '@/hooks/useContent';
import { contentService } from '@/services';
import type { PortfolioCategory, PortfolioItem } from '@/types/content';
import { cx, unsplash } from '@/lib/utils';

const FILTERS: Array<{ value: PortfolioCategory | 'all'; label: string }> = [
  { value: 'all', label: 'Tüm Hikayeler' },
  { value: 'dugun', label: 'Düğün' },
  { value: 'dis-cekim', label: 'Dış Çekim' },
  { value: 'hikaye', label: 'Düğün Hikayesi' },
  { value: 'save-the-date', label: 'Save The Date' },
  { value: 'nisan', label: 'Nişan' },
];

export default function PortfolioPage() {
  const { data: items = [], loading } = useContent(() => contentService.getPortfolio());
  const [filter, setFilter] = useState<PortfolioCategory | 'all'>('all');
  const [selectedCouple, setSelectedCouple] = useState<PortfolioItem | null>(null);

  const stripRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  const visible = useMemo(() => {
    if (filter === 'all') return items;
    return items.filter((i) => i.category === filter);
  }, [items, filter]);

  // Kesintisiz otomatik akış
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      if (!stripRef.current) return;
      const el = stripRef.current;
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 10) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: 1.5, behavior: 'auto' });
      }
    }, 28);
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <>
      <Seo
        title="Düğün & Dış Çekim Hikâyeleri | BORA FİLM"
        description="BORA FİLM portfolyosu: Samsun sahillerinden Kapadokya vadilerine, Paris'ten İtalya göllerine editoryal, zamansız düğün ve dış çekim hikâyeleri."
        keywords={['düğün hikayeleri', 'dış çekim fotoğrafları', 'samsun düğün fotoğrafçısı portfolyo', 'zarif düğün fotoğrafları']}
      />

      <PageHero
        eyebrow="Portfolyo & Sinematik Arşiv"
        title="Sevginin zamansız film kareleri."
        description="Her çiftimizin kendi ışığında, kendi duygusuyla kaydettiğimiz editoryal düğün ve dış çekim hikâyeleri."
        image={{ src: unsplash('1606216794074-735e91aa2c92', 1400), alt: 'Zarif duvaklı gelin portresi' }}
      />

      {/* BÖLÜM 1: OTOMATİK AKAN FİLM ŞERİDİ — Tıklanamaz, sadece görsel akış */}
      <section className="section section-filmstrip" aria-label="Otomatik Kayan Film Şeridi">
        <div className="container">
          <Reveal className="filmstrip-intro">
            <p className="eyebrow">Sinematik Çekim Akışı</p>
            <h2 className="display" style={{ marginBottom: '12px' }}>
              Unutulmaz Anlardan <em>Seçkin Kareler</em>
            </h2>
            <p className="filmstrip-subtitle">
              Çiftlerimizin en saf tebessümleri ve kurgusuz anları.
            </p>
          </Reveal>
        </div>

        <div
          className="filmstrip-track-wrapper"
          ref={stripRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <div className="filmstrip-track">
            {items.map((item) => (
              <article
                key={`strip-${item.id}`}
                className="filmstrip-card filmstrip-card--static"
              >
                <div className="filmstrip-perforation filmstrip-perforation--top" aria-hidden="true" />
                <div className="filmstrip-media">
                  <SmartImage
                    image={item.cover}
                    sizes="360px"
                    className="filmstrip-img"
                  />
                </div>
                <div className="filmstrip-perforation filmstrip-perforation--bottom" aria-hidden="true" />

                <div className="filmstrip-caption">
                  <span className="filmstrip-tag">
                    {item.date ? item.date : 'ÖZEL ÇEKİM'}
                  </span>
                  <h3 className="filmstrip-couple">{item.couple}</h3>
                  <small className="filmstrip-loc">{item.location}</small>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BÖLÜM 2: EDİTORYAL HİKÂYELER — Tıklanabilir kartlar */}
      <section className="section section--cream portfolio-grid-section" aria-label="Tüm Çift Hikayeleri">
        <div className="container">
          <div className="portfolio-nav-header">
            <Reveal className="center">
              <p className="eyebrow">Tüm Çekimler</p>
              <h2 className="display">
                Çiftlerimizin <em>Hikâyeleri</em>
              </h2>
            </Reveal>

            <div className="portfolio-filters-wrap">
              <div className="filters" role="tablist" aria-label="Kategori filtresi">
                {FILTERS.map((f) => {
                  const isActive = filter === f.value;
                  const count = f.value === 'all' ? items.length : items.filter((i) => i.category === f.value).length;
                  return (
                    <button
                      key={f.value}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      className={cx('filters__btn', isActive && 'is-active')}
                      onClick={() => setFilter(f.value)}
                    >
                      <span>{f.label}</span>
                      <span className="filters__badge">{count}</span>
                      {isActive && <motion.span layoutId="filter-underline-glow" className="filters__line" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {loading ? (
            <div className="stories-grid">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="skeleton" style={{ height: '420px', borderRadius: '16px' }} />
              ))}
            </div>
          ) : visible.length === 0 ? (
            <div className="center" style={{ padding: '60px 0' }}>
              <p className="lead">Bu kategoride henüz çalışma bulunmuyor.</p>
            </div>
          ) : (
            <div className="stories-grid">
              {visible.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.35, delay: (idx % 3) * 0.06 }}
                  className="story-tile"
                  onClick={() => setSelectedCouple(item)}
                  data-cursor="hover"
                >
                  <div className="story-tile__image-box">
                    <SmartImage
                      image={item.cover}
                      sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    />
                    <div className="story-tile__veil" />
                    <div className="story-tile__hover-content">
                      <span className="story-tile__action">Çekim Detaylarını Gör →</span>
                    </div>
                  </div>

                  <div className="story-tile__meta">
                    <div className="story-tile__top">
                      <span className="story-tile__category">
                        {item.category === 'dis-cekim' ? 'Dış Çekim' : item.category === 'dugun' ? 'Düğün' : item.category === 'hikaye' ? 'Düğün Hikayesi' : item.category === 'save-the-date' ? 'Save The Date' : item.category === 'nisan' ? 'Nişan' : item.category}
                      </span>
                      {item.date && <small className="story-tile__date">{item.date}</small>}
                    </div>
                    <h3 className="story-tile__couple">{item.couple}</h3>
                    <p className="story-tile__loc">
                      <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 21s-8-7.5-8-12a8 8 0 1 1 16 0c0 4.5-8 12-8 12z" />
                        <circle cx="12" cy="9" r="3" />
                      </svg>
                      {item.location}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          )}

          {/* İstatistik & Güven Şeridi: Modern Lüks Tasarımlı Kartlar */}
          <div className="portfolio-stats-grid">
            <Reveal className="portfolio-stat-card">
              <span className="portfolio-stat-card__icon">✦</span>
              <strong>650+</strong>
              <span className="portfolio-stat-card__title">Mutlu Çift & Hikâye</span>
              <p className="portfolio-stat-card__desc">Dünyanın dört bir yanında kaydedilen eşsiz aşk belgeselleri</p>
            </Reveal>
            <Reveal delay={0.1} className="portfolio-stat-card">
              <span className="portfolio-stat-card__icon">❖</span>
              <strong>12</strong>
              <span className="portfolio-stat-card__title">Yıllık Sinematik Tecrübe</span>
              <p className="portfolio-stat-card__desc">Işığın, kompozisyonun ve zamansız estetiğin ustalıkla buluşması</p>
            </Reveal>
            <Reveal delay={0.2} className="portfolio-stat-card">
              <span className="portfolio-stat-card__icon">✧</span>
              <strong>%100</strong>
              <span className="portfolio-stat-card__title">Doğal & Zamansız Sanat</span>
              <p className="portfolio-stat-card__desc">Kurgusuz, samimi ve nesiller boyu yaşayacak anılar</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* BÖLÜM 3: LÜKS TAM EKRAN DETAY GALERİSİ */}
      <CoupleStoryModal
        item={selectedCouple}
        onClose={() => setSelectedCouple(null)}
      />

      <CtaBanner />
    </>
  );
}

/**
 * Tam ekran, ferah ve lüks fotoğraf galerisi modalı.
 * Fotoğraflar orijinal oranlarında (aspect-ratio) korunarak gösterilir.
 * Sol/sağ ok navigasyonu + küçük önizleme şeridi.
 */
function CoupleStoryModal({
  item,
  onClose,
}: {
  item: PortfolioItem | null;
  onClose: () => void;
}) {
  const [activePhoto, setActivePhoto] = useState<number>(0);

  const galleryList = item?.gallery && item.gallery.length > 0 ? item.gallery : item ? [item.cover] : [];
  const currentImage = galleryList[activePhoto] || item?.cover;

  const goNext = useCallback(() => {
    setActivePhoto((prev) => (prev + 1) % galleryList.length);
  }, [galleryList.length]);

  const goPrev = useCallback(() => {
    setActivePhoto((prev) => (prev - 1 + galleryList.length) % galleryList.length);
  }, [galleryList.length]);

  useEffect(() => {
    setActivePhoto(0);
    if (!item) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [item, onClose, goNext, goPrev]);

  if (!item || !currentImage) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="gallery-lightbox"
        role="dialog"
        aria-modal="true"
        aria-label={`${item.couple} Galeri`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
      >
        {/* Üst bilgi çubuğu */}
        <div className="gallery-lightbox__topbar">
          <div className="gallery-lightbox__info">
            <span className="gallery-lightbox__brand">BORA FİLM</span>
            <h2 className="gallery-lightbox__couple">{item.couple}</h2>
            <span className="gallery-lightbox__meta">
              {item.location}{item.date ? ` · ${item.date}` : ''}
            </span>
          </div>
          <button
            type="button"
            className="gallery-lightbox__close"
            onClick={onClose}
            aria-label="Kapat"
          >
            ✕
          </button>
        </div>

        {/* Ana fotoğraf alanı — doğal aspect-ratio korunarak gösterilir */}
        <div className="gallery-lightbox__stage" onClick={(e) => e.stopPropagation()}>
          {galleryList.length > 1 && (
            <button
              type="button"
              className="gallery-lightbox__nav gallery-lightbox__nav--prev"
              onClick={goPrev}
              aria-label="Önceki fotoğraf"
            >
              ‹
            </button>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={currentImage.src}
              className="gallery-lightbox__img-wrap"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={currentImage.src}
                alt={currentImage.alt}
                className="gallery-lightbox__img"
                draggable={false}
              />
            </motion.div>
          </AnimatePresence>

          {galleryList.length > 1 && (
            <button
              type="button"
              className="gallery-lightbox__nav gallery-lightbox__nav--next"
              onClick={goNext}
              aria-label="Sonraki fotoğraf"
            >
              ›
            </button>
          )}
        </div>

        {/* Bilgi & Açıklama Alanı — Fotoğraftan net şekilde ayrılmış ferah dikey hiyerarşi */}
        <div className="gallery-lightbox__details" onClick={(e) => e.stopPropagation()}>
          {galleryList.length > 1 && (
            <span className="gallery-lightbox__counter-badge">
              {activePhoto + 1} / {galleryList.length} Fotoğraf
            </span>
          )}
          {item.description && (
            <p className="gallery-lightbox__desc">{item.description}</p>
          )}
        </div>

        {/* Alt küçük resim şeridi */}
        {galleryList.length > 1 && (
          <div className="gallery-lightbox__thumbs" onClick={(e) => e.stopPropagation()}>
            {galleryList.map((photo, i) => (
              <button
                key={i}
                type="button"
                className={cx('gallery-lightbox__thumb', i === activePhoto && 'is-active')}
                onClick={() => setActivePhoto(i)}
                aria-label={`Fotoğraf ${i + 1}`}
              >
                <img src={photo.src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
