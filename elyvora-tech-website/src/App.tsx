import { lazy, Suspense } from "react";
import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, m as motion, useReducedMotion } from "framer-motion";
import { Navbar, Footer, QuoteProvider } from "./components/layout/index";
import { ScrollToTop, WhatsAppButton } from "./components/ui/index";
import { usePageTitle } from "./hooks/usePageTitle";

// Home is the landing page. Its chunk starts downloading as soon as this module
// evaluates, in parallel with the entry, so the first paint of its H1 is not
// delayed by a request that only starts after the app has rendered.
const homeModule = import("./pages/Home");
const Home = lazy(() => homeModule);
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const Portfolio = lazy(() => import("./pages/Portfolio"));
const Technologies = lazy(() => import("./pages/Technologies"));
const Team = lazy(() => import("./pages/Team"));
const Careers = lazy(() => import("./pages/Careers"));
const CareerApply = lazy(() => import("./pages/CareerApply"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogDetail = lazy(() => import("./pages/DetailPages").then((m) => ({ default: m.BlogDetailPage })));
const ServiceDetail = lazy(() => import("./pages/DetailPages").then((m) => ({ default: m.ServiceDetailPage })));
const ProjectDetail = lazy(() => import("./pages/DetailPages").then((m) => ({ default: m.ProjectDetailPage })));
const TeamDetail = lazy(() => import("./pages/DetailPages").then((m) => ({ default: m.TeamDetailPage })));
const TechnologyDetail = lazy(() => import("./pages/DetailPages").then((m) => ({ default: m.TechnologyDetailPage })));
const Contact = lazy(() => import("./pages/Contact"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsAndConditions = lazy(() => import("./pages/TermsAndConditions"));
const Admin = lazy(() => import("./pages/Admin"));
const NotFound = lazy(() => import("./pages/NotFound"));

function PageFallback() {
  return (
    <div role="status" aria-label="Loading page" className="flex min-h-[50vh] items-center justify-center">
      <span aria-hidden="true" className="h-8 w-8 animate-spin rounded-full border-[3px] border-line border-t-brand" />
    </div>
  );
}

function Shell() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");
  const reduce = useReducedMotion();
  usePageTitle(location.pathname);
  return (
    <div className="min-h-screen bg-white font-sans text-charcoal antialiased selection:bg-brand selection:text-white">
      <ScrollToTop />
      {!isAdmin && (
        <button type="button" onClick={() => { const el = document.getElementById("main-content"); el?.setAttribute("tabindex", "-1"); el?.focus({ preventScroll: true }); el?.scrollIntoView(); }} className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white">
          Skip to content
        </button>
      )}
      <QuoteProvider>
        {!isAdmin && <Navbar />}
        <AnimatePresence mode="wait">
          <motion.main
            id="main-content"
            key={location.pathname}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: reduce ? 0 : 0.32, ease: "easeOut" }}
          >
            <Suspense fallback={<PageFallback />}>
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/services/:slug" element={<ServiceDetail />} />
                <Route path="/portfolio" element={<Portfolio />} />
                <Route path="/portfolio/:slug" element={<ProjectDetail />} />
                <Route path="/technologies" element={<Technologies />} />
                <Route path="/technologies/:slug" element={<TechnologyDetail />} />
                <Route path="/team" element={<Team />} />
                <Route path="/team/:slug" element={<TeamDetail />} />
                <Route path="/careers" element={<Careers />} />
                <Route path="/careers/:id/apply" element={<CareerApply />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:slug" element={<BlogDetail />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
                <Route path="/admin/*" element={<Admin />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </motion.main>
        </AnimatePresence>
        {!isAdmin && <Footer />}
        {!isAdmin && (
          <aside aria-label="Quick contact">
            <WhatsAppButton />
          </aside>
        )}
      </QuoteProvider>
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Shell />
    </HashRouter>
  );
}
