import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Seo } from '@/components/common/Seo';
import { PageHero } from '@/components/common/PageHero';
import { Reveal } from '@/components/common/Reveal';
import { useSiteSettings } from '@/context/SiteSettingsContext';
import { useContent } from '@/hooks/useContent';
import { contentService } from '@/services';
import type { InquiryPayload } from '@/types/content';
import { unsplash } from '@/lib/utils';

type Errors = Partial<Record<keyof InquiryPayload, string>>;

const validate = (v: InquiryPayload): Errors => {
  const e: Errors = {};
  if (v.fullName.trim().length < 3) e.fullName = 'Lütfen adınızı ve soyadınızı girin.';
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Geçerli bir e-posta adresi girin.';
  if (v.phone.replace(/\D/g, '').length < 10) e.phone = 'Geçerli bir telefon numarası girin.';
  if (!v.eventDate) e.eventDate = 'Etkinlik tarihini seçin.';
  return e;
};

export default function ContactPage() {
  const settings = useSiteSettings();
  const [params] = useSearchParams();
  const { data: packages = [] } = useContent(() => contentService.getPackages());
  const [values, setValues] = useState<InquiryPayload>({
    fullName: '',
    email: '',
    phone: '',
    eventDate: '',
    packageId: params.get('paket') ?? '',
    message: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const set = (k: keyof InquiryPayload) => (e: { target: { value: string } }) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setStatus('sending');
    try {
      await contentService.submitInquiry(values);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  const field = (k: keyof InquiryPayload, label: string, type = 'text', props: Record<string, unknown> = {}) => (
    <div className="field">
      <input
        id={k}
        type={type}
        placeholder=" "
        value={values[k] ?? ''}
        onChange={set(k)}
        aria-invalid={!!errors[k]}
        aria-describedby={errors[k] ? `${k}-err` : undefined}
        {...props}
      />
      <label htmlFor={k}>{label}</label>
      {errors[k] && <span id={`${k}-err`} className="field__error">{errors[k]}</span>}
    </div>
  );

  return (
    <>
      <Seo
        title="İletişim & Teklif Al | BORA FİLM"
        description="Düğün veya dış çekim tarihiniz için hemen teklif alın. BORA FİLM: Samsun merkezli, dünyayı gezen profesyonel fotoğraf & film ekibi."
        keywords={['bora film iletişim', 'düğün fotoğrafçısı teklif al', 'samsun düğün fotoğrafçısı randevu', '0544 108 5515']}
      />
      <PageHero
        eyebrow="Bize Ulaşın"
        title="Bir kahve eşliğinde tanışalım."
        description="Tarihinizi ayırtmak, hayalinizdeki çekim rotasını konuşmak veya aklınızdaki soruları sormak için buradayız."
        image={{ src: unsplash('1537633552985-df8429e8048b', 1400), alt: 'Gülümseyen mutlu çift portresi' }}
      />

      <section className="section" id="contact-form">
        <div className="container contact">
          <Reveal className="contact__info">
            <p className="eyebrow">Rezervasyon & Bilgi</p>
            <h2 className="display">
              Tarihiniz <em>boşta mı?</em>
            </h2>
            <p className="lead">
              Formu doldurun, tarihinizi kontrol edip 24 saat içinde size özel hazırladığımız teklifimizle dönüş yapalım.
            </p>

            <dl className="contact-info-list">
              <div className="contact-info-item">
                <dt>Doğrudan İletişim / GSM</dt>
                <dd>
                  <a href={`tel:${settings.phone.replace(/\s/g, '')}`} className="contact-link">
                    {settings.phone}
                  </a>
                </dd>
              </div>

              <div className="contact-info-item">
                <dt>WhatsApp Hattı</dt>
                <dd>
                  <a
                    href={`https://wa.me/${settings.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link"
                  >
                    Hızlı Mesaj Gönder ({settings.phone})
                  </a>
                </dd>
              </div>

              <div className="contact-info-item">
                <dt>E-Posta</dt>
                <dd>
                  <a href={`mailto:${settings.email}`} className="contact-link">
                    {settings.email}
                  </a>
                </dd>
              </div>

              <div className="contact-info-item">
                <dt>Merkez & Çalışma Alanı</dt>
                <dd>
                  <span>{settings.address}</span>
                  <small style={{ display: 'block', color: 'var(--c-muted)', fontSize: '13px', marginTop: '4px' }}>
                    Samsun çıkışlı olarak Türkiye geneli ve tüm dünyada çekim yapıyoruz.
                  </small>
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={0.15} className="contact__form-wrap">
            <AnimatePresence mode="wait">
              {status === 'sent' ? (
                <motion.div
                  key="ok"
                  className="contact__success"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="status"
                >
                  <span className="contact__success-icon">✓</span>
                  <h3>Talebiniz Alındı!</h3>
                  <p>
                    {values.fullName}, mesajınız bize ulaştı. Seçtiğiniz tarih takvimimizde kontrol edilip{' '}
                    <strong>{values.phone}</strong> numaranız veya e-postanız üzerinden en kısa sürede dönüş sağlanacaktır.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus('idle');
                      setValues({ fullName: '', email: '', phone: '', eventDate: '', packageId: '', message: '' });
                    }}
                    className="btn btn--outline btn--sm"
                    style={{ marginTop: '20px' }}
                  >
                    Yeni Mesaj Gönder
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" className="contact__form" onSubmit={onSubmit} noValidate exit={{ opacity: 0 }}>
                  <div className="contact__form-head">
                    <h3>Teklif Formu</h3>
                    <p>Çekim planınızla ilgili detayları paylaşın, size en uygun paketi sunalım.</p>
                  </div>

                  {field('fullName', 'Adınız ve Soyadınız', 'text', { autoComplete: 'name' })}

                  <div className="field-row">
                    {field('phone', 'Telefon (05XX...)', 'tel', { autoComplete: 'tel' })}
                    {field('email', 'E-posta Adresiniz', 'email', { autoComplete: 'email' })}
                  </div>

                  <div className="field-row">
                    {field('eventDate', 'Düğün / Çekim Tarihi', 'date')}
                    <div className="field">
                      <select id="packageId" value={values.packageId} onChange={set('packageId')}>
                        <option value="">İlgilendiğiniz Paket (Opsiyonel)</option>
                        {packages.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name} ({p.subtitle})
                          </option>
                        ))}
                      </select>
                      <label htmlFor="packageId" className="field__label--static">
                        Paket Tercihi
                      </label>
                    </div>
                  </div>

                  <div className="field">
                    <textarea
                      id="message"
                      rows={4}
                      placeholder=" "
                      value={values.message}
                      onChange={set('message')}
                    />
                    <label htmlFor="message">Aklınızdaki mekan, şehir veya özel istekleriniz...</label>
                  </div>

                  {status === 'error' && (
                    <p className="field__error">İletim sırasında bir hata oluştu. Lütfen doğrudan telefonla bize ulaşın.</p>
                  )}

                  <button type="submit" className="btn btn--gold btn--block" disabled={status === 'sending'}>
                    {status === 'sending' ? 'Talebiniz Gönderiliyor...' : 'Teklif Al & Tarihi Sorgula'}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </section>
    </>
  );
}
