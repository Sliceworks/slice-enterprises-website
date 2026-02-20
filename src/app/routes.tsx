import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { VerifiedProperty } from "./pages/VerifiedProperty";
import { PropertyDetail } from "./pages/PropertyDetail";
import { VisionWebBuilders } from "./pages/VisionWebBuilders";
import { KreativesHub } from "./pages/KreativesHub";
import { RulesPodcast } from "./pages/RulesPodcast";
import { EpisodeDetail } from "./pages/EpisodeDetail";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "verified-property", Component: VerifiedProperty },
      { path: "verified-property/:id", Component: PropertyDetail },
      { path: "vision-web-builders", Component: VisionWebBuilders },
      { path: "kreatives-hub", Component: KreativesHub },
      { path: "rules-podcast", Component: RulesPodcast },
      { path: "rules-podcast/:id", Component: EpisodeDetail },
      { path: "about", Component: About },
      { path: "contact", Component: Contact },
      { path: "*", Component: NotFound },
    ],
  },
]);
