import { Link } from 'react-router-dom';
import { useSiteSettings } from '@/context/SiteSettingsContext';

export function Footer() {
  const { brandName, tagline, navigation, socials, phone, email, address } = useSiteSettings();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <p className="footer__logo">{brandName}</p>
          <p className="footer__tagline">{tagline}</p>
          <p className="footer__quote">“Her kare, yıllar sonra yeniden yaşanacak bir an.”</p>
        </div>

        <nav aria-label="Alt menü">
          <h2 className="footer__title">Sayfalar</h2>
          <ul>
            {navigation.map((n) => (
              <li key={n.path}>
                <Link to={n.path}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <address className="footer__contact">
          <h2 className="footer__title">İletişim</h2>
          <a href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a>
          <a href={`mailto:${email}`}>{email}</a>
          <span>{address}</span>
        </address>

        <div>
          <h2 className="footer__title">Takip Edin</h2>
          <ul className="footer__socials">
            {socials.map((s) => (
              <li key={s.platform}>
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container footer__bottom">
        <small>© {year} {brandName}. Tüm hakları saklıdır.</small>
        <small>İstanbul · Türkiye</small>
      </div>
    </footer>
  );
}
