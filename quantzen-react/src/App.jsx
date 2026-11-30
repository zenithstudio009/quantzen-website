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
import WhitepapersHub from "./pages/WhitepapersHub";
import WhitepaperQuantumEra from "./pages/WhitepaperQuantumEra";
import WhitepaperIotCbom from "./pages/WhitepaperIotCbom";
import ProductDetailPage from "./pages/ProductDetailPage";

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

          {/* 12 Dedicated QuantZen Product Pages */}
          <Route path="/products/cbom-pqc-scanner" element={<ProductDetailPage slug="cbom-pqc-scanner" />} />
          <Route path="/products/crypto-agility-key-provenance" element={<ProductDetailPage slug="crypto-agility-key-provenance" />} />
          <Route path="/products/pqc-migration-verification" element={<ProductDetailPage slug="pqc-migration-verification" />} />
          <Route path="/products/live-wire-ebpf-probe" element={<ProductDetailPage slug="live-wire-ebpf-probe" />} />
          <Route path="/products/qiskit-simulation-attack-lab" element={<ProductDetailPage slug="qiskit-simulation-attack-lab" />} />
          <Route path="/products/cloud-cryptographic-discovery" element={<ProductDetailPage slug="cloud-cryptographic-discovery" />} />
          <Route path="/products/hardware-hsm-server-security" element={<ProductDetailPage slug="hardware-hsm-server-security" />} />
          <Route path="/products/regulatory-compliance-audit-vault" element={<ProductDetailPage slug="regulatory-compliance-audit-vault" />} />
          <Route path="/products/autonomous-red-agent" element={<ProductDetailPage slug="autonomous-red-agent" />} />
          <Route path="/products/green-agent-auto-fix" element={<ProductDetailPage slug="green-agent-auto-fix" />} />
          <Route path="/products/unified-ciso-control-plane" element={<ProductDetailPage slug="unified-ciso-control-plane" />} />
          <Route path="/products/quantzen-ai-copilot" element={<ProductDetailPage slug="quantzen-ai-copilot" />} />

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

          {/* Whitepapers Hub & Published Whitepapers */}
          <Route path="/resources/whitepapers" element={<WhitepapersHub />} />
          <Route
            path="/resources/whitepapers/why-iot-manufacturers-need-cryptographic-bill-of-materials"
            element={<WhitepaperIotCbom />}
          />
          <Route
            path="/resources/whitepapers/understanding-post-quantum-cryptography"
            element={<WhitepaperQuantumEra />}
          />

          {/* 8-Cluster PQC Knowledge Hub & Pillar Guides (dynamically backed by knowledgeData.js) */}
          <Route path="/knowledge" element={<KnowledgeHub />} />
          <Route path="/knowledge/:slug" element={<KnowledgeArticle />} />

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
