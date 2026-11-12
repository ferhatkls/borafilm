import { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { CustomCursor } from '@/components/common/CustomCursor';
import { FloatingActions } from '@/components/common/FloatingActions';
import { ScrollToTop } from '@/components/common/ScrollToTop';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';

function PageLoader() {
  return (
    <div className="page-loader" role="status" aria-live="polite">
      <span className="page-loader__mark">B</span>
      <span className="sr-only">Yükleniyor…</span>
    </div>
  );
}

export function Layout() {
  const location = useLocation();

  return (
    <ErrorBoundary>
      <a href="#main" className="skip-link">
        İçeriğe geç
      </a>
      <ScrollToTop />
      <CustomCursor />
      <Header />
      <main id="main" tabIndex={-1} key={location.pathname} className="main-content">
        <ErrorBoundary>
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
      <FloatingActions />
    </ErrorBoundary>
  );
}
