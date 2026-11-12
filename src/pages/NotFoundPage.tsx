import { Link } from 'react-router-dom';
import { Seo } from '@/components/common/Seo';

export default function NotFoundPage() {
  return (
    <section className="not-found">
      <Seo title="Sayfa Bulunamadı" description="Aradığınız sayfa bulunamadı." noIndex />
      <p className="eyebrow">404</p>
      <h1 className="display">Bu kare <em>kayıp.</em></h1>
      <p>Aradığınız sayfa taşınmış ya da hiç var olmamış olabilir.</p>
      <Link to="/" className="btn btn--dark">Ana Sayfaya Dön</Link>
    </section>
  );
}
