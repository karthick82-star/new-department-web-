import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Chatbot from './components/Chatbot/Chatbot';
import WhatsAppFloating from './components/WhatsApp/WhatsAppFloating';
import { LoadingSpinner } from './components/UI/StatusComponents';
import { initAnalytics, trackPageView } from './utils/analytics';

// Eagerly load HomePage for optimal LCP; code-split secondary routes
import HomePage from './pages/HomePage';
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ObjectivePage = lazy(() => import('./pages/ObjectivePage'));
const FacultyPage = lazy(() => import('./pages/FacultyPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const LabPage = lazy(() => import('./pages/LabPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const ContributorsPage = lazy(() => import('./pages/ContributorsPage'));
const MagazinePage = lazy(() => import('./pages/MagazinePage'));
const BatchDashboard = lazy(() => import('./pages/batch/BatchDashboard'));
const BatchDetailPage = lazy(() => import('./pages/batch/BatchDetailPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function ScrollToTop() {
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    trackPageView(`${pathname}${search}`);
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, search, hash]);

  return null;
}

function Layout() {
  const { pathname } = useLocation();
  const isBatchDetail = /^\/batch\/.+/.test(pathname);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <ScrollToTop />
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Suspense fallback={<LoadingSpinner message="Loading page..." />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/objective" element={<ObjectivePage />} />
            <Route path="/faculty" element={<FacultyPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/lab" element={<LabPage />} />
            <Route path="/lab-infrastructure" element={<LabPage />} />
            <Route path="/batch" element={<BatchDashboard />} />
            <Route path="/batch/:year" element={<BatchDetailPage />} />
            <Route path="/magazine" element={<MagazinePage />} />
            <Route path="/contributors" element={<ContributorsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      {!isBatchDetail && <Footer />}
      <Chatbot />
      <WhatsAppFloating />
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4500,
            style: {
              fontFamily: 'var(--font-body)',
              fontSize: '0.9rem',
              borderRadius: '10px',
              background: '#FFFFFF',
              color: '#18151F',
              border: '1px solid #D1CBD8',
              boxShadow: '0 2px 8px rgba(24, 21, 31, 0.035)',
            },
            success: { iconTheme: { primary: '#9333EA', secondary: '#FFFFFF' } },
            error: {
              style: {
                background: '#FEF2F2',
                color: '#991B1B',
                border: '1px solid #FECACA',
              },
            },
          }}
        />
        <Layout />
      </BrowserRouter>
    </MotionConfig>
  );
}
