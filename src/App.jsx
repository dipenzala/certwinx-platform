import React, { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ThemeMotionProvider } from './context/ThemeMotionContext';
import { ExperienceProvider } from './experience/core/ExperienceContext';
import { AuthProvider } from './context/AuthContext';
import { ProjectCartProvider } from './context/ProjectCartContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import MobileStickyNav from './components/layout/MobileStickyNav';
import FluidCursor from './experience/effects/FluidCursor';
import ScrollProgress from './components/motion/ScrollProgress';
import Preloader from './components/ui/Preloader';
import FloatingAssistant from './components/ui/FloatingAssistant';
import ToastContainer from './components/ui/Toast';
import RetiredRoute from './components/ui/RetiredRoute';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { ScrollTrigger } from './lib/gsap';

const Home = lazy(() => import('./pages/Home'));
const ExperienceCity = lazy(() => import('./pages/ExperienceCity'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const CategoryLanding = lazy(() => import('./pages/CategoryLanding'));
const Industries = lazy(() => import('./pages/Industries'));
const Portfolio = lazy(() => import('./pages/Portfolio'));
const CaseStudies = lazy(() => import('./pages/CaseStudies'));
const Packages = lazy(() => import('./pages/Packages'));
const PackageDetail = lazy(() => import('./pages/PackageDetail'));
const ComparePackages = lazy(() => import('./pages/ComparePackages'));
const BuildPackage = lazy(() => import('./pages/BuildPackage'));
const CostCalculator = lazy(() => import('./pages/CostCalculator'));
const Quotation = lazy(() => import('./pages/Quotation'));
const Consultation = lazy(() => import('./pages/Consultation'));
const Contact = lazy(() => import('./pages/Contact'));
const Blog = lazy(() => import('./pages/Blog'));
const Careers = lazy(() => import('./pages/Careers'));
const Support = lazy(() => import('./pages/Support'));
const ClientLogin = lazy(() => import('./pages/client/ClientLogin'));
const ClientDashboard = lazy(() => import('./pages/client/ClientDashboard'));
const Admin = lazy(() => import('./pages/admin/Admin'));
const PrivacyPolicy = lazy(() => import('./pages/legal/PrivacyPolicy'));
const Terms = lazy(() => import('./pages/legal/Terms'));
const RefundPolicy = lazy(() => import('./pages/legal/RefundPolicy'));
const Disclaimer = lazy(() => import('./pages/legal/Disclaimer'));
const CookiePolicy = lazy(() => import('./pages/legal/CookiePolicy'));
const NotFound = lazy(() => import('./pages/NotFound'));

function ScrollReset() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const t = setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => clearTimeout(t);
  }, [pathname]);
  return null;
}

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error, info) {
    console.error('Page error:', error, info);
  }
  componentDidUpdate(prevProps) {
    if (this.state.hasError && prevProps.routeKey !== this.props.routeKey) {
      this.setState({ hasError: false });
    }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[70vh] flex items-center justify-center bg-[#030712] text-ice px-6">
          <div className="text-center max-w-md space-y-4">
            <h1 className="font-display text-2xl font-bold">Page encountered an error</h1>
            <p className="text-sm text-slatex">Please refresh or return to the homepage.</p>
            <div className="flex justify-center gap-3">
              <button onClick={() => window.location.reload()} className="px-5 py-2.5 rounded-full bg-brand-gradient text-white text-xs font-semibold">
                Refresh
              </button>
              <a href="/" className="px-5 py-2.5 rounded-full border border-white/20 text-xs text-ice">
                Home
              </a>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function AppRoutes() {
  const location = useLocation();
  return (
    <ErrorBoundary routeKey={location.pathname}>
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/experience" element={<ExperienceCity />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />

        {/* Dedicated Service Category Routes */}
        <Route path="/website-development" element={<CategoryLanding categorySlug="website-development" />} />
        <Route path="/app-development" element={<CategoryLanding categorySlug="app-development" />} />
        <Route path="/software-development" element={<CategoryLanding categorySlug="software-development" />} />
        <Route path="/ai-solutions" element={<CategoryLanding categorySlug="ai-solutions" />} />
        <Route path="/automation" element={<CategoryLanding categorySlug="automation" />} />
        <Route path="/digital-marketing" element={<CategoryLanding categorySlug="digital-marketing" />} />
        <Route path="/seo" element={<CategoryLanding categorySlug="seo" />} />
        <Route path="/branding" element={<CategoryLanding categorySlug="branding" />} />
        <Route path="/video-production" element={<CategoryLanding categorySlug="video-production" />} />
        <Route path="/cloud-services" element={<CategoryLanding categorySlug="cloud-services" />} />
        <Route path="/cyber-security" element={<CategoryLanding categorySlug="cyber-security" />} />

        {/* Industries & Portfolio */}
        <Route path="/industries" element={<Industries />} />
        <Route path="/industries/:slug" element={<Industries />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/portfolio/:slug" element={<Portfolio />} />
        <Route path="/case-studies" element={<CaseStudies />} />
        <Route path="/case-studies/:slug" element={<CaseStudies />} />

        {/* Packages, Builder, Calculator & Quotes */}
        <Route path="/packages" element={<Packages />} />
        <Route path="/packages/:slug" element={<PackageDetail />} />
        <Route path="/compare-packages" element={<ComparePackages />} />
        <Route path="/build-your-package" element={<BuildPackage />} />
        <Route path="/cost-calculator" element={<CostCalculator />} />
        <Route path="/quotation" element={<Quotation />} />
        <Route path="/consultation" element={<Consultation />} />
        <Route path="/contact" element={<Contact />} />

        {/* Company & Insights */}
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<Blog />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/support" element={<Support />} />

        {/* Client Portal & Super Admin */}
        <Route path="/client/login" element={<ClientLogin />} />
        <Route path="/client/dashboard" element={<ClientDashboard />} />
        <Route path="/admin/login" element={<Admin />} />
        <Route path="/admin/*" element={<Admin />} />

        {/* Legal */}
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/refund-policy" element={<RefundPolicy />} />
        <Route path="/cookie-policy" element={<CookiePolicy />} />
        <Route path="/disclaimer" element={<Disclaimer />} />

        {/* Legacy Advisory Routes — Honest Retired Page (Not blind redirect to /) */}
        <Route path="/certifications" element={<RetiredRoute serviceName="Certifications & Accreditations Advisory" />} />
        <Route path="/startup" element={<RetiredRoute serviceName="Startup India / DPIIT Advisory" />} />
        <Route path="/msme" element={<RetiredRoute serviceName="MSME Advisory" />} />
        <Route path="/funding" element={<RetiredRoute serviceName="Government Funding Advisory" />} />
        <Route path="/schemes" element={<RetiredRoute serviceName="Government Schemes Directory" />} />
        <Route path="/schemes/:slug" element={<RetiredRoute serviceName="Government Scheme Page" />} />
        <Route path="/eligibility" element={<RetiredRoute serviceName="Scheme Eligibility Checker" />} />
        <Route path="/eligibility/80-iac" element={<RetiredRoute serviceName="Section 80-IAC Eligibility" />} />
        <Route path="/eligibility/results" element={<RetiredRoute serviceName="Eligibility Results" />} />
        <Route path="/tools" element={<RetiredRoute serviceName="Legacy Advisory Tools" />} />
        <Route path="/tools/:toolId" element={<RetiredRoute serviceName="Legacy Advisory Tool" />} />
        <Route path="/resources" element={<RetiredRoute serviceName="Legacy Advisory Resources" />} />

        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </ErrorBoundary>
  );
}

function LoadingScreen() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#030712]">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 rounded-full border-2 border-[#00E5FF] border-t-transparent animate-spin" />
        <span className="font-mono-tech text-[10px] tracking-[0.28em] text-slatex uppercase">CERTWINX</span>
      </div>
    </div>
  );
}

function AppShell() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isWorkspace = pathname.startsWith('/admin') || pathname.startsWith('/client');
  useSmoothScroll();

  return (
    <>
      {!isWorkspace && !preloaderDone && (
        <Preloader onComplete={() => setPreloaderDone(true)} />
      )}

      <ToastContainer />

      <div className="relative min-h-screen bg-[#020305] text-[#F8FAFC]">
        {!isWorkspace && <FluidCursor />}
        {!isWorkspace && <ScrollProgress />}
        {!isWorkspace && <Header onMenuToggle={setMobileMenuOpen} />}

        <main className={`relative z-10 ${isWorkspace ? '' : 'pb-16 lg:pb-0'}`}>
          <Suspense fallback={<LoadingScreen />}>
            <AppRoutes />
          </Suspense>
        </main>

        {!isWorkspace && <Footer />}
        {!isWorkspace && <FloatingAssistant />}
        {!isWorkspace && <MobileStickyNav hidden={mobileMenuOpen} />}
      </div>
    </>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <ThemeMotionProvider>
        <ExperienceProvider>
          <AuthProvider>
            <ProjectCartProvider>
              <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
                <ScrollReset />
                <AppShell />
              </Router>
            </ProjectCartProvider>
          </AuthProvider>
        </ExperienceProvider>
      </ThemeMotionProvider>
    </HelmetProvider>
  );
}
