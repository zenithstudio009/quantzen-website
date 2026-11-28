import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./i18n/LanguageContext";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Product from "./pages/Product";
import Security from "./pages/Security";
import UseCases from "./pages/UseCases";
import Deployment from "./pages/Deployment";
import Press from "./pages/Press";
import About from "./pages/About";
import Contact from "./pages/Contact";
import WhyNow from "./pages/Whynow";
import NotFound from "./pages/NotFound";
import WhitepaperQuantumEra from "./pages/WhitepaperQuantumEra";

const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfUse = lazy(() => import("./pages/TermsOfUse"));
const CookiePolicy = lazy(() => import("./pages/CookiePolicy"));
const ResponsibleDisclosurePolicy = lazy(() => import("./pages/ResponsibleDisclosurePolicy"));
const ExportControl = lazy(() => import("./pages/ExportControl"));
const SolutionPage = lazy(() => import("./pages/SolutionPage"));
const RegulationPage = lazy(() => import("./pages/RegulationPage"));
const ToolsHub = lazy(() => import("./pages/ToolsHub"));
const ReadinessAssessmentTool = lazy(() => import("./pages/ReadinessAssessmentTool"));
const PqcComparatorTool = lazy(() => import("./pages/PqcComparatorTool"));
const CbomExplorerTool = lazy(() => import("./pages/CbomExplorerTool"));
const NistReferenceTool = lazy(() => import("./pages/NistReferenceTool"));
const KnowledgeHub = lazy(() => import("./pages/KnowledgeHub"));
const KnowledgeArticle = lazy(() => import("./pages/KnowledgeArticle"));

function RouteFallback() {
  return (
    <div className="min-h-[50vh] bg-white flex items-center justify-center p-8 font-mono text-xs text-slate-500">
      Loading QuantZen™ module...
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/product" element={<Product />} />
          <Route path="/security" element={<Security />} />
          <Route path="/use-cases" element={<UseCases />} />
          <Route path="/deployment" element={<Deployment />} />
          <Route path="/press" element={<Press />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/whynow" element={<WhyNow />} />

          {/* Commercial Platform & Industry Solutions */}
          <Route
            path="/platform/cbom-cryptographic-discovery"
            element={<SolutionPage slug="cbom-cryptographic-discovery" />}
          />
          <Route path="/platform/crypto-agility" element={<SolutionPage slug="crypto-agility" />} />
          <Route path="/platform/pqc-migration" element={<SolutionPage slug="pqc-migration" />} />
          <Route
            path="/platform/agentic-ai-security"
            element={<SolutionPage slug="agentic-ai-security" />}
          />
          <Route path="/solutions/banking-fintech" element={<SolutionPage slug="banking-fintech" />} />
          <Route
            path="/solutions/embedded-iot-telecom"
            element={<SolutionPage slug="embedded-iot-telecom" />}
          />

          {/* Regional Regulatory Guides */}
          <Route path="/regulations/india-rbi-dpdp" element={<RegulationPage slug="india-rbi-dpdp" />} />
          <Route path="/regulations/us-nist-cnsa" element={<RegulationPage slug="us-nist-cnsa" />} />
          <Route path="/regulations/eu-uk-cra-ncsc" element={<RegulationPage slug="eu-uk-cra-ncsc" />} />

          {/* Interactive PQC Tools */}
          <Route path="/tools" element={<ToolsHub />} />
          <Route path="/tools/quantum-readiness-assessment" element={<ReadinessAssessmentTool />} />
          <Route path="/tools/pqc-algorithm-comparator" element={<PqcComparatorTool />} />
          <Route path="/tools/cbom-explorer" element={<CbomExplorerTool />} />
          <Route path="/tools/nist-pqc-reference" element={<NistReferenceTool />} />

          {/* Whitepapers */}
          <Route
            path="/resources/whitepapers/understanding-post-quantum-cryptography"
            element={<WhitepaperQuantumEra />}
          />

          {/* 8-Cluster PQC Knowledge Hub & Pillar Guides */}
          <Route path="/knowledge" element={<KnowledgeHub />} />
          <Route
            path="/knowledge/what-is-post-quantum-cryptography"
            element={<KnowledgeArticle slug="what-is-post-quantum-cryptography" />}
          />
          <Route
            path="/knowledge/harvest-now-decrypt-later"
            element={<KnowledgeArticle slug="harvest-now-decrypt-later" />}
          />
          <Route
            path="/knowledge/nist-pqc-standards-explained"
            element={<KnowledgeArticle slug="nist-pqc-standards-explained" />}
          />
          <Route
            path="/knowledge/what-is-cryptographic-bill-of-materials"
            element={<KnowledgeArticle slug="what-is-cryptographic-bill-of-materials" />}
          />
          <Route
            path="/knowledge/what-is-crypto-agility"
            element={<KnowledgeArticle slug="what-is-crypto-agility" />}
          />
          <Route
            path="/knowledge/how-to-perform-quantum-readiness-assessment"
            element={<KnowledgeArticle slug="how-to-perform-quantum-readiness-assessment" />}
          />
          <Route
            path="/knowledge/post-quantum-cryptography-for-banks"
            element={<KnowledgeArticle slug="post-quantum-cryptography-for-banks" />}
          />
          <Route
            path="/knowledge/autonomous-agentic-ai-in-cybersecurity"
            element={<KnowledgeArticle slug="autonomous-agentic-ai-in-cybersecurity" />}
          />
          <Route
            path="/knowledge/quantzen-verify-route-prove-architecture"
            element={<KnowledgeArticle slug="quantzen-verify-route-prove-architecture" />}
          />

          {/* Legal & Compliance */}
          <Route path="/privacypolicy" element={<PrivacyPolicy />} />
          <Route path="/termsofuse" element={<TermsOfUse />} />
          <Route path="/cookie" element={<CookiePolicy />} />
          <Route path="/responsibledisclosurepolicy" element={<ResponsibleDisclosurePolicy />} />
          <Route path="/exportcontrol" element={<ExportControl />} />

          {/* Explicit 404 (no Soft 404) */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      </Suspense>
    </LanguageProvider>
  );
}
