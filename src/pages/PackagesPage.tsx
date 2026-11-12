import { Seo } from '@/components/common/Seo';
import { PageHero } from '@/components/common/PageHero';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Reveal } from '@/components/common/Reveal';
import { PackagesGrid } from '@/components/sections/PackagesGrid';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { useContent } from '@/hooks/useContent';
import { contentService } from '@/services';
import { unsplash } from '@/lib/utils';

const packagePerks = [
  {
    icon: '✦',
    title: 'Şeffaf & Net Fiyatlar',
    desc: 'Sözleşme sonrasında gizli maliyet veya ek sürpriz ücretlerle asla karşılaşmazsınız.',
  },
  {
    icon: '⚡',
    title: 'Hızlı Ön Teslimat',
    desc: 'Düğünden sonraki ilk 72 saat içinde sosyal medyada paylaşabileceğiniz en özel 15 kare dijital olarak iletilir.',
  },
  {
    icon: '❖',
    title: 'Lüks & El İşçiliği Albümler',
    desc: 'Yıllarca bozulmayan asitsiz ipek mat fotoğraf kağıtları ve İtalyan deri/keten ciltleme kalitesi.',
  },
  {
    icon: '✈',
    title: 'Şehirlerarası & Yurt Dışı',
    desc: 'Samsun çıkışlı ekibimizle Türkiye’nin 81 iline ve dünyanın tüm rotalarına organize seyahat imkanı.',
  },
];

const faqs = [
  ['Çekim tarihini ne kadar önce ayırtmalıyız?', 'Özellikle yaz ve sonbahar düğün sezonu için takvimimiz aylar öncesinden dolmaktadır. En az 3 ila 6 ay öncesinde iletişime geçmenizi öneririz.'],
  ['Kapora ile tarih ayırtabilir miyim?', 'Evet, çekim tarihinizin takvimimizde bloke edilmesi için paket tutarının %30’u kapora olarak alınır ve resmi sözleşmemiz yapılır.'],
  ['Samsun dışı veya yurt dışı çekim yapıyor musunuz?', 'Kesinlikle! BORA FİLM ekibi olarak Samsun merkezliyiz ancak çekimlerimizin büyük kısmını İstanbul, Kapadokya, Ege kıyıları ve Avrupa ülkelerinde gerçekleştiriyoruz.'],
  ['Fotoğraf ve videolar ne zaman teslim edilir?', 'İlk 3 gün içinde sosyal medya teaser seçkisi teslim edilir. Tüm fotoğrafların sanatsal renk düzenlemesi 3-4 hafta içinde, onaylanan albümler ise basımın ardından kargolanır.'],
  ['Paket içeriklerine ekleme veya çıkarma yapabilir miyiz?', 'Elbette. Her çiftimizin hikayesi özeldir. Drone çekimi, 2. fotoğrafçı veya ek aile albümü gibi opsiyonları paketinize dilediğiniz gibi dahil edebilirsiniz.'],
];

export default function PackagesPage() {
  const { data: packages = [] } = useContent(() => contentService.getPackages());

  return (
    <>
      <Seo
        title="Çekim Paketleri & Fiyatlar | BORA FİLM"
        description="Başlangıç, Standart ve VIP Sinematik düğün fotoğrafçılığı ve klip paketleri. Şeffaf fiyatlandırma ve üstün kalite."
        keywords={['düğün fotoğraf paketleri', 'düğün klibi fiyatları', 'dış çekim fiyat', 'samsun düğün fotoğrafçısı paketler']}
      />
      <PageHero
        eyebrow="Şeffaf Hizmet Standartları"
        title="Sizin için özenle tasarlanan paketler."
        description="Farklı ihtiyaçlara ve beklentilere uygun, sürpriz maliyet içermeyen profesyonel çekim çözümleri."
        image={{ src: unsplash('1520854221256-17451cc331bf', 1400), alt: 'Gelin çiçek buketi ve zarif detay' }}
      />

      {/* Paket Kartları Bölümü */}
      <section className="section section--cream">
        <div className="container">
          <SectionHeading
            eyebrow="2026 / 2027 Sezonu"
            title="Düğün & Dış Çekim *Paketlerimiz*"
            subtitle="TRANSPARENT PRICING"
          />
          <PackagesGrid packages={packages} />
        </div>
      </section>

      {/* Neden BORA FİLM? Avantaj Kartları */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Ayrıcalıklar"
            title="Tüm paketlerimizde *standart* gelen kalite"
          />
          <div className="perks-grid">
            {packagePerks.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1} className="perk-card">
                <span className="perk-card__icon">{p.icon}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Sıkça Sorulan Sorular */}
      <section className="section section--cream" aria-labelledby="faq-heading">
        <div className="container container--narrow">
          <SectionHeading eyebrow="Aklınıza Takılanlar" title="Sıkça *sorulan sorular*" />
          <div className="faq">
            {faqs.map(([q, a], i) => (
              <Reveal key={q} delay={i * 0.08}>
                <details className="faq__item">
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
