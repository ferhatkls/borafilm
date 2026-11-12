import { Link, useParams } from 'react-router-dom';
import { Seo } from '@/components/common/Seo';
import { PageHero } from '@/components/common/PageHero';
import { Reveal } from '@/components/common/Reveal';
import { SmartImage } from '@/components/common/SmartImage';
import { VenueShowcase } from '@/components/sections/VenueShowcase';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { useContent } from '@/hooks/useContent';
import { contentService } from '@/services';
import NotFoundPage from './NotFoundPage';

export default function VenueDetailPage() {
  const { slug = '' } = useParams();
  const { data: venue, loading } = useContent(() => contentService.getVenueBySlug(slug), [slug]);

  if (loading) return <div className="page-loader" role="status"><span className="page-loader__mark">B</span></div>;
  if (!venue) return <NotFoundPage />;

  return (
    <>
      <Seo
        title={venue.name}
        description={venue.description}
        image={venue.cover.src}
        type="article"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Place',
          name: venue.name,
          description: venue.description,
          image: venue.cover.src,
          address: venue.location,
        }}
      />
      <PageHero eyebrow={venue.eyebrow} title={venue.name} description={venue.location} image={venue.cover} />

      <article>
        <section className="section">
          <div className="container container--narrow center">
            <Reveal>
              <p className="lead">{venue.description}</p>
            </Reveal>
          </div>
        </section>

        {venue.features.length > 0 && <VenueShowcase venue={venue} showLink={false} />}

        {venue.gallery.length > 0 && (
          <section className="section" aria-label={`${venue.name} galerisi`}>
            <div className="container venue-gallery">
              {venue.gallery.map((img, i) => (
                <Reveal key={img.src} delay={i * 0.1} className="venue-gallery__item" data-cursor="view">
                  <SmartImage image={img} sizes="(max-width: 900px) 100vw, 33vw" />
                </Reveal>
              ))}
            </div>
          </section>
        )}

        <div className="container center mb-lg">
          <Link to="/mekanlar" className="link-arrow">
            <span aria-hidden="true">←</span> Tüm mekanlar
          </Link>
        </div>
      </article>
      <CtaBanner />
    </>
  );
}
