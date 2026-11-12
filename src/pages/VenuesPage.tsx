import { Seo } from '@/components/common/Seo';
import { PageHero } from '@/components/common/PageHero';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Reveal } from '@/components/common/Reveal';
import { SmartImage } from '@/components/common/SmartImage';
import { VenueShowcase } from '@/components/sections/VenueShowcase';
import { useContent } from '@/hooks/useContent';
import { contentService } from '@/services';
import { unsplash } from '@/lib/utils';

export default function VenuesPage() {
  const { data: venues = [] } = useContent(() => contentService.getVenues());
  const flagship = venues.find((v) => v.features.length > 0);

  return (
    <>
      <Seo
        title="Çekim Rotaları & Mekanlar | BORA FİLM"
        description="Samsun sahil şeridi, Kapadokya, yaylalar ve Avrupa metropolleri. BORA FİLM ile aşkınıza yakışan eşsiz çekim mekanları."
        keywords={['düğün çekim mekanları', 'samsun dış çekim yerleri', 'kapadokya düğün fotoğrafçısı', 'destination wedding mekanları']}
      />
      <PageHero
        eyebrow="Eşsiz Çekim Rotaları"
        title="Aşkınıza yakışan sinematik mekanlar."
        description="Samsun merkezli ekibimizle Karadeniz'in saklı cennetlerinden dünyanın en romantik şehirlerine uzanan rotalar."
        image={{ src: unsplash('1505944357431-27579db47558', 1400), alt: 'Doğal çekim rotası ve göl manzarası' }}
      />
      {flagship && <VenueShowcase venue={flagship} showLink={false} />}

      <section className="section section--cream">
        <div className="container">
          <SectionHeading eyebrow="Popüler Rotalar" title="Keşfetmeye *değer* adresler" />
          <ul className="venue-list">
            {venues.map((v, i) => (
              <Reveal as="li" key={v.id} delay={i * 0.12}>
                <article className="venue-card">
                  <div className="venue-card__img">
                    <SmartImage image={v.cover} sizes="(max-width: 900px) 100vw, 33vw" />
                  </div>
                  <div className="venue-card__body">
                    <small>{v.location}</small>
                    <h3>{v.name}</h3>
                    <p>{v.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
