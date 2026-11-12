import { Seo } from '@/components/common/Seo';
import { PageHero } from '@/components/common/PageHero';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SmartImage } from '@/components/common/SmartImage';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { unsplash } from '@/lib/utils';

const values = [
  {
    num: '01',
    title: 'Doğallık & Ruh',
    subtitle: 'Kurgusuz Anlar',
    text: 'Poz verdirmek yerine aşkınızı yaşamanızı istiyoruz. En büyüleyici kareler, birbirinize baktığınız o plansız saniyelerde saklıdır.',
  },
  {
    num: '02',
    title: 'Sinematik Estetik',
    subtitle: 'Zamansız Renkler',
    text: 'Geçici akımların ötesinde, 20 yıl sonra bile aynı sıcaklıkla bakacağınız sinematik tonlama, ışık dengesi ve derin kompozisyonlar.',
  },
  {
    num: '03',
    title: 'Sınır Tanımayan Tutku',
    subtitle: 'Samsun’dan Dünyaya',
    text: 'Samsun merkezli atölyemizden yola çıkarak Türkiye’nin her köşesinde ve dünyanın önde gelen romantik şehirlerinde hikayenizi belgeliyoruz.',
  },
];

const teamMoments = [
  {
    title: 'Çekim Öncesi Planlama',
    desc: 'Işığın altın saatini ve mekan dokusunu çiftimizle birlikte önceden analiz ediyoruz.',
    image: { src: unsplash('1469371670807-013ccf25f16a', 800), alt: 'Çekim planlama süreci' },
  },
  {
    title: 'Sinematik Ekipman & Drone',
    desc: 'En son teknoloji 4K sinema kameraları ve havadan perspektif katan lisanslı drone çekimleri.',
    image: { src: unsplash('1522673607200-164d1b6ce486', 800), alt: 'Profesyonel kamera ve çekim' },
  },
  {
    title: 'El İşçiliği Albüm Sanatı',
    desc: 'İtalya ve yerli atölyelerde el işçiliğiyle üretilen deri, keten ve kadife kapaklı panoramik albümler.',
    image: { src: unsplash('1465495976277-4387d4b0b4c6', 800), alt: 'El yapımı lüks albüm detay' },
  },
];

const process = [
  { step: '01', title: 'Tanışma & Konsept', desc: 'Hayallerinizi, çift olarak tarzınızı ve düğün gününüzün ritmini bir kahve eşliğinde planlıyoruz.' },
  { step: '02', title: 'Işık & Rota Belirleme', desc: 'Günün en büyüleyici ışık saatlerine göre mekanları ve çekim takvimini adım adım oluşturuyoruz.' },
  { step: '03', title: 'Büyülü Çekim Günü', desc: 'Sessiz ve profesyonel bir dost gibi yanınızdayız; günün tüm heyecanını kesintisiz belgeliyoruz.' },
  { step: '04', title: 'Sanatsal Teslimat', desc: 'Renk düzenlemesi yapılmış dijital seçki, sinematik klip ve el yapımı lüks albümleriniz adresinize teslim ediliyor.' },
];

export default function AboutPage() {
  return (
    <>
      <Seo
        title="Hakkımızda | BORA FİLM"
        description="Samsun merkezli düğün fotoğrafçılığı ve videografi ekibi BORA FİLM. Doğal, sinematik ve zamansız aşk hikayeleri."
        keywords={['bora film hakkında', 'samsun düğün fotoğrafçısı', 'destination wedding videographer', 'profesyonel düğün ekibi']}
      />
      <PageHero
        eyebrow="Hikayemiz & Felsefemiz"
        title="Işığın, sevginin ve anın peşinde."
        description="Samsun’dan dünyanın dört bir yanına uzanan samimi, lüks ve sinematik düğün hikayeleri."
        image={{ src: unsplash('1529636798458-92182e662485', 1400), alt: 'Altın saatte günbatımı çifti' }}
      />

      {/* Manifest Bölümü */}
      <section className="section">
        <div className="container split">
          <Reveal className="split__media" data-cursor="hover">
            <SmartImage
              image={{ src: unsplash('1583939003579-730e3918a45a', 1000), alt: 'Bora Film çekim hazırlığı' }}
              sizes="(max-width: 900px) 100vw, 45vw"
            />
          </Reveal>
          <Reveal delay={0.15} className="split__text">
            <p className="eyebrow">Biz Kimiz?</p>
            <h2 className="display">
              Samsun’dan Dünya Sahnesine: <em>BORA FİLM</em>
            </h2>
            <p className="lead">
              BORA FİLM; düğün gününü klişelerden ve yapay pozlardan arındırıp bir sanat filmine dönüştürme tutkusuyla kuruldu.
            </p>
            <p style={{ marginBottom: '18px' }}>
              Merkezimiz Karadeniz’in incisi Samsun’da yer alsa da; ruhumuz her zaman yeni rotaların ve çiftlerin peşinde.
              Kapadokya’nın vadilerinden Paris’in tarihi sokaklarına, Ege kıyılarından İsviçre göllerine kadar dünyanın her köşesinde aşkı belgeliyoruz.
            </p>
            <div className="quote-badge">
              <p>“Biz sadece fotoğraf çekmiyoruz; torunlarınıza bırakacağınız yaşayan bir hafıza inşa ediyoruz.”</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Görsel Kartlar: Çekim Dünyamız */}
      <section className="section section--cream">
        <div className="container">
          <SectionHeading
            eyebrow="Özenle İnşa Edilen Deneyim"
            title="Her ayrıntıda *kusursuz* bir vizyon"
            subtitle="CRAFTED WITH PASSION"
          />
          <div className="about-showcase-grid">
            {teamMoments.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.12} className="about-card">
                <div className="about-card__img">
                  <SmartImage image={item.image} sizes="(max-width: 900px) 100vw, 33vw" />
                </div>
                <div className="about-card__body">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Temel Değerlerimiz */}
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Değerlerimiz" title="Bizi farklı kılan *3 temel sütun*" />
          <ul className="values">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 0.12} className="value-card">
                <span className="value-card__num">{v.num}</span>
                <small className="value-card__sub">{v.subtitle}</small>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Süreç Akışı */}
      <section className="section section--cream">
        <div className="container">
          <SectionHeading eyebrow="Süreç" title="Sizinle nasıl *yol alıyoruz?*" />
          <ol className="process">
            {process.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.1} className="process__step">
                <span>{p.step}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
