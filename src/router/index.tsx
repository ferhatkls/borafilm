import { lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';

// Route bazlı code-splitting: her sayfa ayrı chunk olarak yüklenir.
const HomePage = lazy(() => import('@/pages/HomePage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const PortfolioPage = lazy(() => import('@/pages/PortfolioPage'));
const PackagesPage = lazy(() => import('@/pages/PackagesPage'));
const VenuesPage = lazy(() => import('@/pages/VenuesPage'));
const VenueDetailPage = lazy(() => import('@/pages/VenueDetailPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'hakkimizda', element: <AboutPage /> },
      { path: 'portfolyo', element: <PortfolioPage /> },
      { path: 'paketler', element: <PackagesPage /> },
      { path: 'mekanlar', element: <VenuesPage /> },
      { path: 'mekanlar/:slug', element: <VenueDetailPage /> },
      { path: 'iletisim', element: <ContactPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
