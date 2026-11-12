import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useSiteSettings } from '@/context/SiteSettingsContext';
import { cx } from '@/lib/utils';

export function Header() {
  const { brandName, navigation } = useSiteSettings();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const transparent = pathname === '/' && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  // "Teklif Al" buton mantığı: İletişim sayfasındaysa form alanına akıcı kaydırır; farklı sayfadaysa oraya yönlendirir.
  const handleCtaClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (pathname === '/iletisim') {
      const formEl = document.getElementById('contact-form') || document.querySelector('.contact__form-wrap');
      if (formEl) {
        formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const firstInput = formEl.querySelector<HTMLInputElement>('input, textarea');
        firstInput?.focus({ preventScroll: true });
      }
    } else {
      navigate('/iletisim');
    }
  };

  return (
    <header className={cx('header', transparent ? 'header--transparent' : 'header--solid')}>
      <div className="container header__inner">
        <Link to="/" className="brand" aria-label={`${brandName} ana sayfa`}>
          <span className="brand__mark">B</span>
          <span className="brand__name">
            {brandName}
            <small>Wedding Photo & Film</small>
          </span>
        </Link>

        <nav className="nav" aria-label="Ana menü">
          <ul>
            {navigation.map((item) => (
              <li key={item.path}>
                <NavLink to={item.path} end={item.path === '/'} className={({ isActive }) => cx('nav__link', isActive && 'is-active')}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <a href="/iletisim" onClick={handleCtaClick} className="btn btn--outline btn--sm header__cta">
          Teklif Al
        </a>

        <button
          type="button"
          className={cx('burger', open && 'is-open')}
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
        >
          <span />
          <span />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            className="mobile-menu"
            aria-label="Mobil menü"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul>
              {navigation.map((item, i) => (
                <motion.li key={item.path} initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.05 }}>
                  <NavLink to={item.path} end={item.path === '/'}>
                    {item.label}
                  </NavLink>
                </motion.li>
              ))}
              <motion.li initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
                <a
                  href="/iletisim"
                  onClick={(e) => {
                    setOpen(false);
                    handleCtaClick(e);
                  }}
                  className="btn btn--gold"
                  style={{ marginTop: '20px' }}
                >
                  Teklif Al
                </a>
              </motion.li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
