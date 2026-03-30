import { createBrowserRouter } from "react-router";
import { lazy, Suspense } from "react";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";

// Lazy-loaded page components to reduce initial bundle size
const VerifiedProperty = lazy(() => import("./pages/VerifiedProperty").then(m => ({ default: m.VerifiedProperty })));
const PropertyDetail = lazy(() => import("./pages/PropertyDetail").then(m => ({ default: m.PropertyDetail })));
const VisionWebBuilders = lazy(() => import("./pages/VisionWebBuilders").then(m => ({ default: m.VisionWebBuilders })));
const KreativesHub = lazy(() => import("./pages/KreativesHub").then(m => ({ default: m.KreativesHub })));
const RulesPodcast = lazy(() => import("./pages/RulesPodcast").then(m => ({ default: m.RulesPodcast })));
const EpisodeDetail = lazy(() => import("./pages/EpisodeDetail").then(m => ({ default: m.EpisodeDetail })));
const About = lazy(() => import("./pages/About").then(m => ({ default: m.About })));
const Contact = lazy(() => import("./pages/Contact").then(m => ({ default: m.Contact })));

// Fallback loading component
function RouteLoader() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-navy">
      <div className="text-center">
        <p className="text-white/60">Loading...</p>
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
      { path: "verified-property", Component: () => <Suspense fallback={<RouteLoader />}><VerifiedProperty /></Suspense> },
      { path: "verified-property/:id", Component: () => <Suspense fallback={<RouteLoader />}><PropertyDetail /></Suspense> },
      { path: "vision-web-builders", Component: () => <Suspense fallback={<RouteLoader />}><VisionWebBuilders /></Suspense> },
      { path: "kreatives-hub", Component: () => <Suspense fallback={<RouteLoader />}><KreativesHub /></Suspense> },
      { path: "rules-podcast", Component: () => <Suspense fallback={<RouteLoader />}><RulesPodcast /></Suspense> },
      { path: "rules-podcast/:id", Component: () => <Suspense fallback={<RouteLoader />}><EpisodeDetail /></Suspense> },
      { path: "about", Component: () => <Suspense fallback={<RouteLoader />}><About /></Suspense> },
      { path: "contact", Component: () => <Suspense fallback={<RouteLoader />}><Contact /></Suspense> },
      { path: "*", Component: NotFound },
    ],
  },
]);
