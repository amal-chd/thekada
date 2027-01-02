import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect, useRef, lazy, Suspense } from 'react'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import { ScrollRestorer, ScrollToTopButton } from './components/shared/ScrollToTop'
import ServiceContactPopup from './components/services/ServiceContactPopup'
import { useSmoothScroll } from './components/kada-kit/smooth-scroll'
import { live } from './data/liveLinks'

// Core pages
const Home = lazy(() => import('./pages/Home'))
const Services = lazy(() => import('./pages/Services'))
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'))
const Work = lazy(() => import('./pages/Work'))
const CaseStudy = lazy(() => import('./pages/CaseStudy'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const StartProject = lazy(() => import('./pages/StartProject'))

// Products
const KadaDine = lazy(() => import('./pages/products/KadaDine'))
const KadaStay = lazy(() => import('./pages/products/KadaStay'))
const KadaLedger = lazy(() => import('./pages/products/KadaLedger'))
const Sellix = lazy(() => import('./pages/products/Sellix'))
const TheKada = lazy(() => import('./pages/products/TheKada'))
const KadaDelivery = lazy(() => import('./pages/products/KadaDelivery'))
const Puzlume = lazy(() => import('./pages/products/Puzlume'))
const SiteCommons = lazy(() => import('./pages/products/SiteCommons'))

// Compliance & Legal
const Legal = lazy(() => import('./pages/Legal'))
const DeleteAccount = lazy(() => import('./pages/DeleteAccount'))
const NotFound = lazy(() => import('./pages/NotFound'))
const GiftClaim = lazy(() => import('./pages/GiftClaim'))

// Internal (hidden from public nav)
const Careers = lazy(() => import('./pages/Careers'))
const BecomePartner = lazy(() => import('./pages/BecomePartner'))

function PageLoader() {
  return (
    <div style={{
      minHeight: '60vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#FFFFFF',
    }}>
      <div style={{
        width: '40px', height: '40px',
        borderRadius: '50%',
        border: '2px solid rgba(37,99,235,0.15)',
        borderTopColor: '#2563EB',
        animation: 'spin 0.8s linear infinite',
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

function ExternalRedirect({ to }: { to: string }) {
  useEffect(() => {
    let target = to
    if (typeof window !== 'undefined') {
      const isLocal =
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1'
      if (isLocal && target.startsWith('https://admin.thekada.in')) {
        target = target.replace('https://admin.thekada.in', 'http://localhost:5179')
      }
    }
    window.location.replace(target)
  }, [to])
  return <PageLoader />
}

// While the ordering site is offline these go to pages that work (see data/liveLinks).
const ADD_RESTAURANT = live('https://order.thekada.in/add-restaurant')
  ? <ExternalRedirect to="https://order.thekada.in/add-restaurant" />
  : <Navigate to="/products/kada-dine" replace />
const ORDER = live('https://order.thekada.in')
  ? <ExternalRedirect to="https://order.thekada.in" />
  : <Navigate to="/products/the-kada" replace />

export default function App() {
  useSmoothScroll()

  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

// Partner onboarding pages are task pages linked from "Partner with The Kada": no footer.
const NO_FOOTER_ROUTES: string[] = []

export function AppContent() {
  const { pathname } = useLocation()
  // Turns on the page-change fade (motion.css) from the second page onwards.
  const landed = useRef(pathname)
  useEffect(() => {
    if (landed.current !== pathname) document.documentElement.dataset.nav = ''
  }, [pathname])
  const hideFooter = NO_FOOTER_ROUTES.includes(pathname.replace(/\/+$/, ''))

  return (
    <div style={{ background: '#FFFFFF', minHeight: '100vh' }}>
      <a href="#main" className="skip-link">Skip to content</a>
      <ScrollRestorer />
      <Header />
      <div id="main">
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Core pages */}
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<CaseStudy />} />
          <Route path="/products" element={<Navigate to="/work" replace />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/start-project" element={<StartProject />} />

          {/* Product pages */}
          <Route path="/products/kada-dine" element={<KadaDine />} />
          <Route path="/products/kada-stay" element={<KadaStay />} />
          <Route path="/products/kada-ledger" element={<KadaLedger />} />
          <Route path="/products/sellix" element={<Sellix />} />
          <Route path="/products/sellrapp" element={<Navigate to="/products/sellix" replace />} />
          <Route path="/work/sellrapp" element={<Navigate to="/work/sellix" replace />} />
          <Route path="/products/the-kada" element={<TheKada />} />
          <Route path="/products/kada-delivery" element={<KadaDelivery />} />
          <Route path="/products/puzlume" element={<Puzlume />} />
          <Route path="/products/sitecommons" element={<SiteCommons />} />
          <Route path="/products/kada-mess" element={<Navigate to="/work" replace />} />

          {/* Compliance & Legal */}
          <Route path="/legal" element={<Legal />} />
          <Route path="/legal/:type" element={<Legal />} />
          <Route path="/privacy" element={<Legal />} />
          <Route path="/privacy-policy" element={<Legal />} />
          <Route path="/delete-account" element={<DeleteAccount />} />
          <Route path="/account-deletion" element={<DeleteAccount />} />
          <Route path="/data-deletion" element={<DeleteAccount />} />
          {/* Paths the shipped apps link to. Without these they landed on the
              404 page — including the account-deletion link Play requires. */}
          <Route path="/terms" element={<Navigate to="/legal/terms" replace />} />
          <Route path="/terms.html" element={<Navigate to="/legal/terms" replace />} />
          <Route path="/refund" element={<Navigate to="/legal/refunds" replace />} />
          <Route path="/refunds" element={<Navigate to="/legal/refunds" replace />} />
          <Route path="/privacy.html" element={<Navigate to="/privacy" replace />} />
          <Route path="/delete-account.html" element={<Navigate to="/delete-account" replace />} />
          <Route path="/gift/:token" element={<GiftClaim />} />

          {/* Internal / secondary (not in main nav) */}
          {/* The Admin panel has been moved to its own subdomain (admin.thekada.in) */}
          <Route path="/admin" element={<ExternalRedirect to="https://admin.thekada.in" />} />
          <Route path="/admin/*" element={<ExternalRedirect to="https://admin.thekada.in" />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/become-a-partner" element={<BecomePartner />} />
          <Route path="/distributor" element={<Navigate to="/become-a-partner" replace />} />
          <Route path="/distributors" element={<Navigate to="/become-a-partner" replace />} />
          <Route path="/reseller" element={<Navigate to="/become-a-partner" replace />} />
          <Route path="/partner-programme" element={<Navigate to="/become-a-partner" replace />} />
          <Route path="/careers/internship" element={<Navigate to="/careers" replace />} />

          {/* Redirects from old/alternate routes */}
          <Route path="/ecosystem" element={<Navigate to="/work" replace />} />
          <Route path="/request-proposal" element={<Navigate to="/start-project" replace />} />
          <Route path="/proposal" element={<Navigate to="/start-project" replace />} />
          <Route path="/quote" element={<Navigate to="/start-project" replace />} />
          <Route path="/internship" element={<Navigate to="/careers" replace />} />
          <Route path="/internships" element={<Navigate to="/careers" replace />} />
          <Route path="/technology" element={<Navigate to="/services" replace />} />
          <Route path="/insights" element={<Navigate to="/" replace />} />
          <Route path="/press" element={<Navigate to="/about" replace />} />
          <Route path="/investor-relations" element={<Navigate to="/about" replace />} />
          <Route path="/add-restaurant" element={ADD_RESTAURANT} />
          <Route path="/partner" element={ADD_RESTAURANT} />
          <Route path="/order" element={ORDER} />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      </div>
      {!hideFooter && <Footer />}
      <ScrollToTopButton />
      <ServiceContactPopup />
    </div>
  )
}
