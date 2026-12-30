import React, { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ThemeMotionProvider } from './context/ThemeMotionContext';
import { ExperienceProvider } from './experience/core/ExperienceContext';
import { AuthProvider } from './context/AuthContext';
import { ProjectCartProvider } from './context/ProjectCartContext';
import Header from './components/layout/Header';
import Footer from './experience/environments/FinalSupernova';
import MobileStickyNav from './components/layout/MobileStickyNav';
import FluidCursor from './experience/effects/WebGLFluidSmoke';
import ScrollProgress from './components/motion/ScrollProgress';
import Preloader from './components/ui/Preloader';
import FloatingAssistant from './components/ui/FloatingAssistant';
import ToastContainer from './components/ui/Toast';
import RetiredRoute from './components/ui/RetiredRoute';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { ScrollTrigger } from './lib/gsap';

const Home = lazy(() => import('./pages/Home'));
const ExperienceCity = lazy(() => import('./pages/ExperienceCity'));
const ExperiencePlanet = lazy(() => import('./pages/ExperiencePlanet'));
const ExperienceRobot = lazy(() => import('./pages/ExperienceRobot'));
const CreativeLab = lazy(() => import('./pages/CreativeLab'));
const DemoCentre = lazy(() => import('./pages/DemoCentre'));
const AIToolsHub = lazy(() => import('./pages/AIToolsHub'));
const ProjectStudio = lazy(() => import('./pages/ProjectStudio'));
const Directory = lazy(() => import('./pages/Directory'));
const BeyondCategoryPage = lazy(() => import('./pages/BeyondCategoryPage'));
const BeyondServiceDetail = lazy(() => import('./pages/BeyondServiceDetail'));
const BeyondIndustries = lazy(() => import('./pages/BeyondIndustries'));
const SolutionsHub = lazy(() => import('./pages/BeyondHubs').then((m) => ({ default: m.SolutionsHub })));
const ProductsHub = lazy(() => import('./pages/BeyondHubs').then((m) => ({ default: m.ProductsHub })));
const CompanyHub = lazy(() => import('./pages/BeyondHubs').then((m) => ({ default: m.CompanyHub })));
const ResourcesHub = lazy(() => import('./pages/BeyondHubs').then((m) => ({ default: m.ResourcesHub })));
const PackageCategoryRoute = lazy(() => import('./pages/BeyondHubs').then((m) => ({ default: m.PackageCategoryRoute })));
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
        <Route path="/experience/city" element={<ExperienceCity />} />
        <Route path="/experience/planet" element={<ExperiencePlanet />} />
        <Route path="/experience/robot" element={<ExperienceRobot />} />
        <Route path="/experience/laboratory" element={<CreativeLab />} />
        <Route path="/lab" element={<CreativeLab />} />
        <Route path="/lab/:slug" element={<CreativeLab />} />
        <Route path="/creative-lab" element={<CreativeLab />} />
        <Route path="/creative-lab/:slug" element={<CreativeLab />} />
        <Route path="/demos" element={<DemoCentre />} />
        <Route path="/demos/:slug" element={<DemoCentre />} />
        <Route path="/ai-tools" element={<AIToolsHub />} />
        <Route path="/ai-tools/:slug" element={<AIToolsHub />} />
        <Route path="/project-studio" element={<ProjectStudio />} />
        <Route path="/directory" element={<Directory />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:slug" element={<BeyondServiceDetail />} />

        {/* 18 Primary Service Category Routes */}
        <Route path="/website-development" element={<BeyondCategoryPage categorySlug="website-development" />} />
        <Route path="/app-development" element={<BeyondCategoryPage categorySlug="app-development" />} />
        <Route path="/software-development" element={<BeyondCategoryPage categorySlug="software-development" />} />
        <Route path="/artificial-intelligence" element={<BeyondCategoryPage categorySlug="artificial-intelligence" />} />
        <Route path="/business-automation" element={<BeyondCategoryPage categorySlug="business-automation" />} />
        <Route path="/digital-marketing" element={<BeyondCategoryPage categorySlug="digital-marketing" />} />
        <Route path="/seo" element={<BeyondCategoryPage categorySlug="seo" />} />
        <Route path="/graphic-design" element={<BeyondCategoryPage categorySlug="graphic-design" />} />
        <Route path="/video-production" element={<BeyondCategoryPage categorySlug="video-production" />} />
        <Route path="/branding" element={<BeyondCategoryPage categorySlug="branding" />} />
        <Route path="/cloud-infrastructure" element={<BeyondCategoryPage categorySlug="cloud-infrastructure" />} />
        <Route path="/cyber-security" element={<BeyondCategoryPage categorySlug="cyber-security" />} />
        <Route path="/ecommerce-development" element={<BeyondCategoryPage categorySlug="ecommerce-development" />} />
        <Route path="/ui-ux-design" element={<BeyondCategoryPage categorySlug="ui-ux-design" />} />
        <Route path="/it-consulting" element={<BeyondCategoryPage categorySlug="it-consulting" />} />
        <Route path="/game-development" element={<BeyondCategoryPage categorySlug="game-development" />} />
        <Route path="/ar-vr-development" element={<BeyondCategoryPage categorySlug="ar-vr-development" />} />
        <Route path="/maintenance-support" element={<BeyondCategoryPage categorySlug="maintenance-support" />} />

        {/* Backwards-Compatible Aliases */}
        <Route path="/ai-solutions" element={<BeyondCategoryPage categorySlug="artificial-intelligence" />} />
        <Route path="/automation" element={<BeyondCategoryPage categorySlug="business-automation" />} />
        <Route path="/cloud-services" element={<BeyondCategoryPage categorySlug="cloud-infrastructure" />} />

        {/* 30 Industries, Solutions, Products & Portfolio */}
        <Route path="/industries" element={<BeyondIndustries />} />
        <Route path="/industries/:slug" element={<BeyondIndustries />} />
        <Route path="/solutions" element={<SolutionsHub />} />
        <Route path="/solutions/:slug" element={<SolutionsHub />} />
        <Route path="/products" element={<ProductsHub />} />
        <Route path="/products/:slug" element={<ProductsHub />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/portfolio/:slug" element={<Portfolio />} />
        <Route path="/case-studies" element={<CaseStudies />} />
        <Route path="/case-studies/:slug" element={<CaseStudies />} />

        {/* Packages, Builder, Estimator, Studio & Quotes */}
        <Route path="/packages" element={<Packages />} />
        <Route path="/packages/:category" element={<PackageCategoryRoute />} />
        <Route path="/packages/:category/:slug" element={<PackageCategoryRoute />} />
        <Route path="/compare" element={<ComparePackages />} />
        <Route path="/compare-packages" element={<ComparePackages />} />
        <Route path="/build-your-package" element={<BuildPackage />} />
        <Route path="/project-estimator" element={<CostCalculator />} />
        <Route path="/cost-calculator" element={<CostCalculator />} />
        <Route path="/project-brief" element={<ProjectStudio />} />
        <Route path="/request-proposal" element={<Contact />} />
        <Route path="/book-consultation" element={<Consultation />} />
        <Route path="/quotation" element={<Quotation />} />
        <Route path="/consultation" element={<Consultation />} />
        <Route path="/contact" element={<Contact />} />

        {/* Company & Resources */}
        <Route path="/company" element={<CompanyHub section="hub" />} />
        <Route path="/company/about" element={<CompanyHub section="about" />} />
        <Route path="/company/team" element={<CompanyHub section="team" />} />
        <Route path="/company/process" element={<CompanyHub section="process" />} />
        <Route path="/company/technology" element={<CompanyHub section="technology" />} />
        <Route path="/company/careers" element={<CompanyHub section="careers" />} />
        <Route path="/company/partners" element={<CompanyHub section="partners" />} />
        <Route path="/resources" element={<ResourcesHub section="hub" />} />
        <Route path="/resources/blog" element={<ResourcesHub section="blog" />} />
        <Route path="/resources/guides" element={<ResourcesHub section="guides" />} />
        <Route path="/resources/glossary" element={<ResourcesHub section="glossary" />} />
        <Route path="/resources/faqs" element={<ResourcesHub section="faqs" />} />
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
