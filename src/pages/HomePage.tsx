import { Seo } from '@/components/common/Seo';
import { Hero } from '@/components/sections/Hero';
import { IntroSection } from '@/components/sections/IntroSection';
import { StoryScroller } from '@/components/sections/StoryScroller';
import { FeaturedSlider } from '@/components/sections/FeaturedSlider';
import { VenueShowcase } from '@/components/sections/VenueShowcase';
import { PackagesGrid } from '@/components/sections/PackagesGrid';
import { ClientsMarquee } from '@/components/sections/ClientsMarquee';
import { Testimonials } from '@/components/sections/Testimonials';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { SectionHeading } from '@/components/common/SectionHeading';
import { useSiteSettings } from '@/context/SiteSettingsContext';
import { useContent } from '@/hooks/useContent';
import { contentService } from '@/services';
import { unsplash } from '@/lib/utils';

export default function HomePage() {
  const settings = useSiteSettings();
  const { data: portfolio = [] } = useContent(() => contentService.getPortfolio());
  const { data: stories = [] } = useContent(() => contentService.getStories());
  const { data: venues = [] } = useContent(() => contentService.getVenues());
  const { data: packages = [] } = useContent(() => contentService.getPackages());
  const { data: clients = [] } = useContent(() => contentService.getClients());
  const { data: testimonials = [] } = useContent(() => contentService.getTestimonials());

  const featuredVenue = venues.find((v) => v.features.length > 0);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: settings.brandName,
    description: settings.tagline,
    image: settings.hero.poster,
    telephone: settings.phone,
    email: settings.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Samsun',
      addressCountry: 'TR',
      streetAddress: settings.address,
    },
    sameAs: settings.socials.map((s) => s.url),
    priceRange: '₺₺',
  };

  return (
    <>
      <Seo
        title={`${settings.brandName} | Wedding Photography & Film Samsun`}
        description="Samsun merkezli, dünyayı gezen profesyonel düğün fotoğrafçılığı ve videografi ekibi BORA FİLM. Sevginin en zarif hali, zamansız karelerde."
        keywords={['bora film', 'samsun düğün fotoğrafçısı', 'düğün klibi', 'dış çekim', 'wedding videography', 'destination wedding']}
        image={settings.hero.poster}
        jsonLd={jsonLd}
      />
      <Hero content={settings.hero} />
      <IntroSection
        images={[
          { src: unsplash('1520854221256-17451cc331bf', 900), alt: 'Gelin buketiyle sanatsal portre' },
          { src: unsplash('1460978812857-470ed1c77af0', 700), alt: 'El ele tutuşan aşık çift' },
        ]}
      />
      {stories.length > 1 && <StoryScroller stories={stories} />}
      <FeaturedSlider items={portfolio.filter((p) => p.featured)} />
      {featuredVenue && <VenueShowcase venue={featuredVenue} />}
      <section className="section section--cream" aria-labelledby="packages-heading">
        <div className="container">
          <SectionHeading eyebrow="En Çok Tercih Edilen" title="Çekim *Paketlerimiz*" />
          <PackagesGrid packages={packages} />
        </div>
      </section>
      <Testimonials items={testimonials} />
      <ClientsMarquee clients={clients} />
      <CtaBanner />
    </>
  );
}
