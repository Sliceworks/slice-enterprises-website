import { createBrowserRouter } from "react-router";
import { lazy, Suspense } from "react";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { RouteErrorPage } from "./pages/RouteErrorPage";

// Lazy-loaded page components to reduce initial bundle size
const VerifiedProperty = lazy(() => import("./pages/VerifiedProperty").then(m => ({ default: m.VerifiedProperty })));
const LandBankingHub = lazy(() => import("./pages/LandBankingHub").then(m => ({ default: m.LandBankingHub })));
const PropertyDetail = lazy(() => import("./pages/PropertyDetail").then(m => ({ default: m.PropertyDetail })));
const VisionWebBuilders = lazy(() => import("./pages/VisionWebBuilders").then(m => ({ default: m.VisionWebBuilders })));
const KreativesHub = lazy(() => import("./pages/KreativesHub").then(m => ({ default: m.KreativesHub })));
const RulesPodcast = lazy(() => import("./pages/RulesPodcast").then(m => ({ default: m.RulesPodcast })));
const EpisodeDetail = lazy(() => import("./pages/EpisodeDetail").then(m => ({ default: m.EpisodeDetail })));
const About = lazy(() => import("./pages/About").then(m => ({ default: m.About })));
const Contact = lazy(() => import("./pages/Contact").then(m => ({ default: m.Contact })));
const IIEDAssessment = lazy(() => import("./pages/IIEDAssessment").then(m => ({ default: m.IIEDAssessment })));

// Fallback loading component
function RouteLoader() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-navy">
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-gold/20 border-t-gold rounded-full animate-spin mx-auto mb-4" />
        <p className="text-white/40 tracking-widest" style={{ fontSize: "11px", letterSpacing: "0.2em" }}>
          LOADING
        </p>
      </div>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { 
        path: "verified-property", 
        Component: () => <ErrorBoundary><Suspense fallback={<RouteLoader />}><VerifiedProperty /></Suspense></ErrorBoundary>,
        errorElement: <RouteErrorPage />
      },
      { 
        path: "verified-property/land-banking", 
        Component: () => <ErrorBoundary><Suspense fallback={<RouteLoader />}><LandBankingHub /></Suspense></ErrorBoundary>,
        errorElement: <RouteErrorPage />
      },
      { 
        path: "verified-property/:id", 
        Component: () => <ErrorBoundary><Suspense fallback={<RouteLoader />}><PropertyDetail /></Suspense></ErrorBoundary>,
        errorElement: <RouteErrorPage />
      },
      { 
        path: "vision-web-builders", 
        Component: () => <ErrorBoundary><Suspense fallback={<RouteLoader />}><VisionWebBuilders /></Suspense></ErrorBoundary>,
        errorElement: <RouteErrorPage />
      },
      { 
        path: "kreatives-hub", 
        Component: () => <ErrorBoundary><Suspense fallback={<RouteLoader />}><KreativesHub /></Suspense></ErrorBoundary>,
        errorElement: <RouteErrorPage />
      },
      { 
        path: "rules-podcast", 
        Component: () => <ErrorBoundary><Suspense fallback={<RouteLoader />}><RulesPodcast /></Suspense></ErrorBoundary>,
        errorElement: <RouteErrorPage />
      },
      { 
        path: "rules-podcast/:id", 
        Component: () => <ErrorBoundary><Suspense fallback={<RouteLoader />}><EpisodeDetail /></Suspense></ErrorBoundary>,
        errorElement: <RouteErrorPage />
      },
      { 
        path: "about", 
        Component: () => <ErrorBoundary><Suspense fallback={<RouteLoader />}><About /></Suspense></ErrorBoundary>,
        errorElement: <RouteErrorPage />
      },
      { 
        path: "contact", 
        Component: () => <ErrorBoundary><Suspense fallback={<RouteLoader />}><Contact /></Suspense></ErrorBoundary>,
        errorElement: <RouteErrorPage />
      },
      { path: "*", Component: NotFound },
    ],
  },
  {
    path: "/assessments/iied-research-visibility-assessment.pdf",
    Component: () => <ErrorBoundary><Suspense fallback={<RouteLoader />}><IIEDAssessment /></Suspense></ErrorBoundary>,
    errorElement: <RouteErrorPage />
  }
]);
