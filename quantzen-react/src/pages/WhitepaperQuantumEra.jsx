import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Download,
  ExternalLink,
  BookOpen,
  Clock,
  Calendar,
  Share2,
  Check,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";
import PageMeta from "../components/PageMeta";
import Wrap from "../components/Wrap";
import Section from "../components/Section";
import CtaBand from "../components/CtaBand";
import WhitepaperContentGate from "../components/WhitepaperContentGate";
import { WHITEPAPERS } from "../data/whitepapersData";
import { useWhitepaperDownload } from "../context/WhitepaperDownloadContext";

const WP = WHITEPAPERS.find((w) => w.number === "001");
const PAGE_URL =
  "https://www.quantzenpqc.com/resources/whitepapers/understanding-post-quantum-cryptography";

const TOC_ITEMS = [
  { id: "chapter-01", num: "01", label: "Our World Runs on Digital Trust" },
  { id: "chapter-02", num: "02", label: "What Keeps Our Digital World Safe?" },
  { id: "chapter-03", num: "03", label: "What Is a Quantum Computer?" },
  { id: "chapter-04", num: "04", label: "Why Today's Digital Locks May Not Be Enough" },
  { id: "chapter-05", num: "05", label: "Steal Today. Decrypt Tomorrow. (HNDL)" },
  { id: "chapter-06", num: "06", label: "What Is Post-Quantum Cryptography?" },
  { id: "chapter-07", num: "07", label: "The World Is Already Preparing" },
  { id: "chapter-08", num: "08", label: "Who Needs to Prepare?" },
  { id: "chapter-09", num: "09", label: "You Cannot Protect What You Cannot See" },
  { id: "chapter-10", num: "10", label: "How AI Can Help Protect the Digital World" },
  { id: "chapter-11", num: "11", label: "The Journey Towards Quantum-Safe Security" },
  { id: "chapter-12", num: "12", label: "Myths and Facts" },
  { id: "chapter-13", num: "13", label: "Building the Next Generation of Digital Trust" },
  { id: "glossary", num: "14", label: "Glossary & Verified Primary References" },
];

const SECTORS = [
  {
    name: "1. Banking and Fintech",
    focus: "Protect payment networks, mobile banking logins, and interbank links.",
    example:
      "Illustrative Example: A retail bank reviews payment gateway certificates that protect customer account requests.",
  },
  {
    name: "2. Telecommunications",
    focus: "Protect national fibre backbones, mobile authentication, and subscriber links.",
    example:
      "Illustrative Example: A mobile operator inventories SIM provisioning keys deployed across regional towers.",
  },
  {
    name: "3. Healthcare",
    focus: "Protect sensitive patient histories requiring privacy for many decades.",
    example:
      "Illustrative Example: A hospital network safeguards long-term diagnostic archives shared between partner clinics.",
  },
  {
    name: "4. Government & Critical Infrastructure",
    focus: "Protect citizen registries, energy grids, and transport controls.",
    example:
      "Illustrative Example: A municipal utility audits digital signatures used before updating grid controllers.",
  },
  {
    name: "5. Semiconductors & Embedded Systems",
    focus: "Plan compatibility for chips and field hardware running for 10 to 15 years.",
    example:
      "Illustrative Example: An industrial sensor maker checks chip memory limits for larger modern signatures.",
  },
  {
    name: "6. Enterprise Software & Cloud",
    focus: "Trace hidden cryptographic dependencies inside software products and APIs.",
    example:
      "Illustrative Example: A business software team discovers an older library hiding inside a third-party toolkit.",
  },
];

const MYTHS_AND_FACTS = [
  {
    num: "1",
    myth: "Quantum computers will replace all ordinary computers.",
    factTitle: "Quantum computers are specialised computing systems.",
    factBody:
      "Laptops, phones, and servers remain far better for daily tasks; quantum tools complement them for narrow scientific problems.",
  },
  {
    num: "2",
    myth: "Every existing encryption method will become useless.",
    factTitle: "Quantum computing affects different mechanisms differently.",
    factBody:
      "Public-key methods (RSA and ECC) face exposure, while many shared-key locks stay resilient with stronger key sizes [1].",
  },
  {
    num: "3",
    myth: "We should wait until quantum computers can break current encryption.",
    factTitle: "Discovery, preparation and migration can take years.",
    factBody:
      "Large enterprises hold complex software chains, and long-lived encrypted data can be captured now before upgrades finish [8].",
  },
  {
    num: "4",
    myth: "Using post-quantum cryptography requires purchasing a quantum computer.",
    factTitle: "PQC runs on conventional computing systems.",
    factBody:
      "Organisations deploy post-quantum software updates across ordinary servers, apps, and cloud setups without quantum hardware [1].",
  },
  {
    num: "5",
    myth: "Quantum-safe migration always requires replacing entire IT infrastructures.",
    factTitle: "Many systems upgrade incrementally; select hardware may need replacement.",
    factBody:
      "Software, configuration gateways, and certificates can often transition step by step once crypto-agility practices are built [7][10].",
  },
  {
    num: "6",
    myth: "Artificial intelligence can guarantee complete cybersecurity.",
    factTitle: "AI is a supporting technology requiring controls and oversight.",
    factBody:
      "Agentic AI accelerates analysis, while testing verification, operational authorisation, and accountability stay with people.",
  },
  {
    num: "7",
    myth: "There is an exact date when all current cybersecurity will fail.",
    factTitle: "No universally validated date exists for a cryptographically relevant quantum computer.",
    factBody:
      "Guidance dates like UK NCSC 2028 to 2035 support orderly planning rather than predicting an overnight collapse [9].",
  },
];

const GLOSSARY = [
  ["Cryptography", "Using mathematical rules to keep data confidential, authentic, and tamper-evident."],
  ["Encryption", "Scrambling readable data so only authorised key holders can read it."],
  ["Authentication", "Confirming the genuine identity of a person, device, or digital service."],
  ["Digital Signature", "A tamper-evident mathematical seal proving who sent a file and that nothing changed."],
  ["Quantum Computing", "Specialised computing using quantum physics (qubits) for certain scientific and math problems."],
  ["Post-Quantum Cryptography (PQC)", "Updated mathematical locks engineered to run on ordinary computers and resist quantum attacks."],
  ["Cryptographic Bill of Materials (CBOM)", "A structured inventory listing every cryptographic lock, key, and protocol in an organisation."],
  ["Crypto-Agility", "Ability to swap cryptographic safeguards smoothly without rebuilding entire systems."],
  ["Agentic AI", "Goal-directed software workflows using approved tools across steps under human oversight."],
  ["Harvest Now, Decrypt Later (HNDL)", "Capturing encrypted data today to attempt decryption years later if older locks weaken."],
];

const REFERENCES = [
  { id: "ref1", num: "[1]", label: "NIST, Post-Quantum Cryptography Project Overview & What Is Post-Quantum Cryptography?", url: "https://www.nist.gov/pqc" },
  { id: "ref2", num: "[2]", label: "NIST CSRC, Post-Quantum Cryptography Standardization (FIPS 203, 204, 205; Aug 2024)", url: "https://csrc.nist.gov/projects/post-quantum-cryptography" },
  { id: "ref3", num: "[3]", label: "NIST FIPS 203, Module-Lattice-Based Key-Encapsulation Mechanism Standard (ML-KEM)", url: "https://csrc.nist.gov/pubs/fips/203/final" },
  { id: "ref4", num: "[4]", label: "NIST FIPS 204, Module-Lattice-Based Digital Signature Standard (ML-DSA)", url: "https://csrc.nist.gov/pubs/fips/204/final" },
  { id: "ref5", num: "[5]", label: "NIST FIPS 205, Stateless Hash-Based Digital Signature Standard (SLH-DSA)", url: "https://csrc.nist.gov/pubs/fips/205/final" },
  { id: "ref6", num: "[6]", label: "NIST IR 8547, Transition to Post-Quantum Cryptography Standards (2026)", url: "https://csrc.nist.gov/pubs/ir/8547/final" },
  { id: "ref7", num: "[7]", label: "NIST NCCoE, Migration to Post-Quantum Cryptography (SP 1800-38 Series)", url: "https://pages.nist.gov/nccoe-migration-post-quantum-cryptography/" },
  { id: "ref8", num: "[8]", label: "CISA, NSA & NIST, Quantum-Readiness: Migration to Post-Quantum Cryptography (Aug 2023)", url: "https://www.cisa.gov/resources-tools/resources/quantum-readiness-migration-post-quantum-cryptography" },
  { id: "ref9", num: "[9]", label: "UK NCSC, Timelines for Migration to Post-Quantum Cryptography (Mar 2025)", url: "https://www.ncsc.gov.uk/guidance/pqc-migration-timelines" },
  { id: "ref10", num: "[10]", label: "ENISA, Post-Quantum Cryptography: Integration Study (European Union Agency for Cybersecurity)", url: "https://www.enisa.europa.eu/publications/post-quantum-cryptography-integration-study" },
  { id: "ref11", num: "[11]", label: "International Telecommunication Union (ITU-T), Quantum-Safe Security Standardization", url: "https://www.itu.int/en/ITU-T/focusgroups/qd/Pages/default.aspx" },
  { id: "ref12", num: "[12]", label: "Department of Science & Technology, Government of India, National Quantum Mission (NQM)", url: "https://dst.gov.in/national-quantum-mission-nqm" },
  { id: "ref13", num: "[13]", label: "OWASP CycloneDX v1.6, Cryptographic Bill of Materials (CBOM) Specification (Apr 2024)", url: "https://cyclonedx.org/capabilities/cbom/" },
];

function Cite({ id, label }) {
  return (
    <a
      href={`#${id}`}
      className="ml-0.5 align-super text-[11px] font-semibold text-[#1262C5] hover:underline no-underline"
      aria-label={`Reference ${label}`}
    >
      {label}
    </a>
  );
}

function FigureCard({ caption, children }) {
  return (
    <figure className="my-7 rounded-2xl border border-[#DCE6F2] bg-[#F8FBFF] p-3.5 sm:p-6">
      <p className="sm:hidden mb-2 text-center font-mono text-[10.5px] text-[#4A5D78]">
        ← Swipe diagram horizontally to inspect details →
      </p>
      <div className="overflow-x-auto [-webkit-overflow-scrolling:touch] [&_svg]:min-w-[520px] sm:[&_svg]:min-w-0">
        {children}
      </div>
      <figcaption className="mt-3 text-center text-[13px] leading-relaxed text-[#4A5D78]">
        {caption}
      </figcaption>
    </figure>
  );
}

export default function WhitepaperQuantumEra() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(PAGE_URL);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      // Fallback safely ignored in non-clipboard environments
    }
  };

  const linkedinShare = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(PAGE_URL)}`;
  const { openDownloadModal } = useWhitepaperDownload();
  const xShare = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    "The Quantum Era: Understanding the Future of Digital Security (Free 15-page non-technical whitepaper from QuantZen)"
  )}&url=${encodeURIComponent(PAGE_URL)}`;

  return (
    <>
      <PageMeta
        path="/resources/whitepapers/understanding-post-quantum-cryptography"
        title="Post-Quantum Cryptography Explained: The Quantum Era | QuantZen"
        exactTitle={true}
        description="A free, non-technical guide to quantum computing, post-quantum cryptography, digital security and how organisations can prepare for the quantum era."
        ogType="article"
        schemaType="Article"
        authorKey="researchTeam"
        datePublished="2026-11-28"
        dateModified="2026-11-28"
        headline="THE QUANTUM ERA: Understanding the Future of Digital Security"
        breadcrumbs={[
          { name: "Published Whitepapers", path: "/resources/whitepapers" },
          { name: "Whitepaper 001 · The Quantum Era", path: "/resources/whitepapers/understanding-post-quantum-cryptography" },
        ]}
      />

      {/* Publication Cover Hero */}
      <Section className="bg-[#071B35] text-white border-b border-[#1262C5]/30">
        <Wrap>
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 font-mono text-[11.5px] text-sky-200/80"
          >
            <Link to="/" className="hover:text-white no-underline">Home</Link>
            <span>/</span>
            <Link to="/resources/whitepapers" className="hover:text-white no-underline">Published Whitepapers</Link>
            <span>/</span>
            <span className="text-[#13BCE5]">Whitepaper 001: The Quantum Era</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-4 mb-5">
                <span className="inline-flex items-center gap-2.5 rounded-full border border-[#13BCE5]/40 bg-[#1262C5]/25 px-3.5 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#8DE4FA]">
                  QuantZen Knowledge Series &middot; Whitepaper 001
                </span>
                <div className="inline-flex items-center gap-2 rounded-lg bg-white px-2.5 py-1">
                  <img
                    src="/Logo.png"
                    alt="QuantZen™ product mark"
                    width="22"
                    height="22"
                    className="h-5 w-5 object-contain"
                  />
                  <span className="h-3.5 w-px bg-slate-300" aria-hidden="true" />
                  <img
                    src="/quantnexus-logo.png"
                    alt="QuantNexus Technology Private Limited corporate logo"
                    width="72"
                    height="20"
                    className="h-5 w-auto object-contain"
                  />
                </div>
              </div>

              <h1 className="font-disp text-[34px] sm:text-[46px] font-bold tracking-[-0.025em] leading-[1.08] text-white">
                THE QUANTUM ERA
                <span className="block mt-2 text-[20px] sm:text-[26px] font-medium text-[#13BCE5]">
                  Understanding the Future of Digital Security
                </span>
              </h1>

              <p className="mt-4 max-w-[640px] text-[16.5px] leading-relaxed text-slate-200">
                A free, non-technical guide to quantum computing, post-quantum cryptography, artificial intelligence and the future of digital trust. Written for citizens, executives, banking directors, educators, and policymakers, with no prior technical background required.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-sky-100/90">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={14} className="text-[#13BCE5]" />
                  November 2026 Edition
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={14} className="text-[#13BCE5]" />
                  14 min read &middot; 15-page publication
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen size={14} className="text-[#13BCE5]" />
                  Email &amp; PDF edition
                </span>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openDownloadModal(WP, "wp001_hero_download")}
                  className="inline-flex items-center gap-2 rounded-full bg-[#13BCE5] hover:bg-[#3ad0f4] px-6 py-3 text-[14px] font-semibold text-[#071B35] border-0 cursor-pointer shadow-sm transition-colors"
                >
                  <Download size={16} />
                  <span>Download 15-Page PDF (2.2 MB)</span>
                </button>
                <button
                  type="button"
                  onClick={() => openDownloadModal(WP, "wp001_hero_email")}
                  className="inline-flex items-center gap-2 rounded-full border border-sky-300/40 bg-white/10 hover:bg-white/20 px-5 py-3 text-[14px] font-semibold text-white cursor-pointer transition-colors"
                >
                  <span>Email PDF Edition</span>
                  <ExternalLink size={14} />
                </button>
              </div>
            </div>

            {/* Cover Vector Digital Trust Illustration */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#13BCE5]/30 bg-[#092140] p-4 shadow-lg">
                <svg
                  viewBox="0 0 680 360"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Illustration representing digital trust connecting everyday banking, messaging, healthcare, cloud infrastructure, and quantum-resilient safeguards"
                >
                  <rect x="0" y="0" width="680" height="360" rx="12" fill="#092140" />
                  <circle cx="340" cy="175" r="126" fill="none" stroke="#1262C5" strokeWidth="1.4" strokeDasharray="6 6" />
                  <circle cx="340" cy="175" r="90" fill="none" stroke="#13BCE5" strokeWidth="1.6" opacity="0.85" />
                  <path
                    d="M340 78 L412 108 V172 C412 220 380 256 340 274 C300 256 268 220 268 172 V108 Z"
                    fill="#0C2E59"
                    stroke="#13BCE5"
                    strokeWidth="2.4"
                  />
                  <rect x="317" y="162" width="46" height="38" rx="6" fill="#1262C5" stroke="#EAF4FC" strokeWidth="1.8" />
                  <path d="M326 162 V148 C326 138 354 138 354 148 V162" fill="none" stroke="#EAF4FC" strokeWidth="2.4" />
                  <circle cx="340" cy="181" r="4.5" fill="#FFFFFF" />
                  <line x1="158" y1="106" x2="268" y2="138" stroke="#13BCE5" strokeWidth="1.5" />
                  <line x1="158" y1="175" x2="268" y2="175" stroke="#1262C5" strokeWidth="1.8" />
                  <line x1="158" y1="244" x2="268" y2="212" stroke="#13BCE5" strokeWidth="1.5" />
                  <line x1="412" y1="138" x2="522" y2="106" stroke="#13BCE5" strokeWidth="1.5" />
                  <line x1="412" y1="175" x2="522" y2="175" stroke="#1262C5" strokeWidth="1.8" />
                  <line x1="412" y1="212" x2="522" y2="244" stroke="#13BCE5" strokeWidth="1.5" />
                  <rect x="28" y="88" width="130" height="36" rx="8" fill="#0F315D" stroke="#1262C5" />
                  <text x="93" y="110" textAnchor="middle" fill="#EAF4FC" fontSize="11.5" fontWeight="600">Banking &amp; Payments</text>
                  <rect x="28" y="157" width="130" height="36" rx="8" fill="#0F315D" stroke="#13BCE5" />
                  <text x="93" y="179" textAnchor="middle" fill="#EAF4FC" fontSize="11.5" fontWeight="600">Private Messaging</text>
                  <rect x="28" y="226" width="130" height="36" rx="8" fill="#0F315D" stroke="#1262C5" />
                  <text x="93" y="248" textAnchor="middle" fill="#EAF4FC" fontSize="11.5" fontWeight="600">Health &amp; Identity</text>
                  <rect x="522" y="88" width="130" height="36" rx="8" fill="#0F315D" stroke="#1262C5" />
                  <text x="587" y="110" textAnchor="middle" fill="#EAF4FC" fontSize="11.5" fontWeight="600">Cloud &amp; Enterprise</text>
                  <rect x="522" y="157" width="130" height="36" rx="8" fill="#0F315D" stroke="#13BCE5" />
                  <text x="587" y="179" textAnchor="middle" fill="#EAF4FC" fontSize="11.5" fontWeight="600">Quantum Resilience</text>
                  <rect x="522" y="226" width="130" height="36" rx="8" fill="#0F315D" stroke="#1262C5" />
                  <text x="587" y="248" textAnchor="middle" fill="#EAF4FC" fontSize="11.5" fontWeight="600">Public Services</text>
                  <text x="340" y="330" textAnchor="middle" fill="#8DE4FA" fontSize="11" letterSpacing="2">
                    CONFIDENTIALITY &middot; INTEGRITY &middot; AUTHENTICATION
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </Wrap>
      </Section>

      {/* Main Article + Sticky Table of Contents */}
      <WhitepaperContentGate whitepaper={WP}>
      <Section className="bg-white">
        <Wrap>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Sidebar TOC + Social Sharing */}
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-[92px] space-y-6">
                <Link
                  to="/resources/whitepapers"
                  className="inline-flex items-center gap-2 rounded-full border border-[#DCE6F2] bg-[#F8FBFF] hover:border-[#1262C5] px-4 py-2 text-[13px] font-semibold text-[#071B35] no-underline transition-colors"
                >
                  <ArrowLeft size={14} className="text-[#1262C5]" />
                  All Published Whitepapers
                </Link>
                <div className="rounded-2xl border border-[#DCE6F2] bg-[#F8FBFF] p-5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1262C5] mb-3">
                    Table of Contents
                  </p>
                  <nav aria-label="Whitepaper chapters" className="space-y-1.5">
                    {TOC_ITEMS.map((item) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className="flex items-start gap-2.5 rounded-lg px-2.5 py-1.5 text-[13px] leading-snug text-[#243247] hover:bg-[#EAF4FC] hover:text-[#071B35] no-underline transition-colors"
                      >
                        <span className="font-mono text-[11px] font-semibold text-[#1262C5] pt-0.5 shrink-0">
                          {item.num}
                        </span>
                        <span>{item.label}</span>
                      </a>
                    ))}
                  </nav>
                </div>

                {/* Share & Download Box */}
                <div className="rounded-2xl border border-[#DCE6F2] bg-white p-5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52647D] mb-3">
                    Share &amp; Download
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={linkedinShare}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE6F2] px-3 py-1.5 text-[12.5px] font-medium text-[#071B35] hover:border-[#1262C5] no-underline"
                    >
                      <Share2 size={13} />
                      LinkedIn
                    </a>
                    <a
                      href={xShare}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE6F2] px-3 py-1.5 text-[12.5px] font-medium text-[#071B35] hover:border-[#1262C5] no-underline"
                    >
                      <Share2 size={13} />
                      Post on X
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE6F2] bg-white px-3 py-1.5 text-[12.5px] font-medium text-[#071B35] hover:border-[#1262C5] cursor-pointer"
                    >
                      {copied ? <Check size={13} className="text-emerald-600" /> : <Share2 size={13} />}
                      {copied ? "Copied URL" : "Copy Link"}
                    </button>
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1262C5] hover:underline no-underline"
                    >
                      Enterprise Readiness Enquiry
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </div>
            </aside>

            {/* Right Main Educational Body */}
            <article className="lg:col-span-8 space-y-12 text-[16.5px] leading-[1.72] text-[#243247]">
              {/* Chapter 1 */}
              <section id="chapter-01" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Chapter 01 &middot; Why Digital Security Matters
                </p>
                <h2 className="font-disp text-[28px] font-bold text-[#071B35] mb-4">
                  Our World Runs on Digital Trust
                </h2>
                <p>
                  Consider an ordinary morning. Within thirty minutes of waking up, a person might check a savings account balance on a smartphone, reply to a private family message, pay for groceries with a mobile app, open work emails, and book a doctor&rsquo;s appointment online. None of those daily steps requires thinking about computer security, yet every step succeeds only because invisible digital safeguards keep information safe.
                </p>
                <p className="mt-3">
                  Modern societies depend on digital infrastructure across six pillars: <strong>internet banking</strong> for everyday commerce, <strong>mobile payments</strong> at local shops, <strong>private communications</strong> between families and teams, <strong>medical information</strong> kept confidential between patients and clinics, <strong>business operations</strong> connecting global suppliers, and <strong>government services</strong> issuing identity records and civic benefits.
                </p>
                <FigureCard caption="Figure 1. Connected Digital Society: everyday banking, health, messaging, business and civic services rely on three quiet promises of digital trust.">
                  <svg viewBox="0 0 660 236" className="w-full h-auto" role="img" aria-label="Connected society diagram showing an everyday citizen connected to internet banking, mobile payments, private messaging, medical records, business systems, and government services">
                    <line x1="230" y1="118" x2="173" y2="42" stroke="#1262C5" strokeWidth="1.6" strokeDasharray="4 3" />
                    <line x1="230" y1="118" x2="173" y2="118" stroke="#1262C5" strokeWidth="1.6" strokeDasharray="4 3" />
                    <line x1="230" y1="118" x2="173" y2="194" stroke="#1262C5" strokeWidth="1.6" strokeDasharray="4 3" />
                    <line x1="430" y1="118" x2="487" y2="42" stroke="#1262C5" strokeWidth="1.6" strokeDasharray="4 3" />
                    <line x1="430" y1="118" x2="487" y2="118" stroke="#1262C5" strokeWidth="1.6" strokeDasharray="4 3" />
                    <line x1="430" y1="118" x2="487" y2="194" stroke="#1262C5" strokeWidth="1.6" strokeDasharray="4 3" />
                    <circle cx="330" cy="118" r="68" fill="#071B35" />
                    <circle cx="330" cy="118" r="76" fill="none" stroke="#13BCE5" strokeWidth="1.6" />
                    <circle cx="330" cy="96" r="13" fill="#EAF4FC" />
                    <path d="M306 135 C306 119 354 119 354 135" fill="#EAF4FC" />
                    <text x="330" y="155" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600">Everyday Citizen</text>
                    <text x="330" y="169" textAnchor="middle" fill="#13BCE5" fontSize="8.5">Digital Trust Core</text>
                    {[
                      [95, 42, "Internet Banking", "Account balances & transfers"],
                      [95, 118, "Mobile Payments", "Card & instant checkout"],
                      [95, 194, "Private Messaging", "Family & work conversations"],
                      [565, 42, "Medical Records", "Appointments & lab history"],
                      [565, 118, "Business Systems", "Payroll, emails & contracts"],
                      [565, 194, "Government Services", "Digital ID & civic portals"],
                    ].map(([x, y, t, s]) => (
                      <g key={t}>
                        <rect x={x - 82} y={y - 23} width="164" height="46" rx="8" fill="#EAF4FC" stroke="#1262C5" strokeWidth="1.2" />
                        <text x={x} y={y - 4} textAnchor="middle" fill="#071B35" fontSize="11" fontWeight="600">{t}</text>
                        <text x={x} y={y + 12} textAnchor="middle" fill="#4A5D78" fontSize="9">{s}</text>
                      </g>
                    ))}
                  </svg>
                </FigureCard>
                <p>
                  At its heart, digital security upholds three simple everyday promises. <strong>Confidentiality</strong> means private details stay readable only to authorised people. <strong>Integrity</strong> ensures information cannot be silently altered on its way from sender to receiver. <strong>Authentication</strong> confirms you are communicating with your genuine bank, colleague, or hospital rather than an impersonator.
                </p>
                <div className="mt-5 rounded-r-xl border-l-4 border-[#1262C5] bg-[#EAF4FC] p-4 text-[#071B35]">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#1262C5]">Key Takeaway</p>
                  <p className="mt-1 font-medium">Digital security is not simply an IT problem. It is the invisible foundation of commerce, healthcare, civic life and modern society.</p>
                </div>
              </section>

              {/* Chapter 2 */}
              <section id="chapter-02" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Chapter 02 &middot; Everyday Foundations
                </p>
                <h2 className="font-disp text-[28px] font-bold text-[#071B35] mb-4">
                  What Keeps Our Digital World Safe?
                </h2>
                <p>
                  Behind every banking portal, video call, and hospital record sits <strong>cryptography</strong>, the science of protecting information so unauthorised observers cannot read or forge it.<Cite id="ref1" label="[1]" /> Rather than mathematical formulas, everyday physical tools explain clearly how cryptography works in practice.
                </p>
                <div className="my-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-4">
                    <h3 className="font-disp text-[16px] font-bold text-[#071B35] mb-1">Encryption (Locked Box)</h3>
                    <p className="text-[14px] leading-relaxed">Turns a plain message into scrambled text, like placing a letter inside a sturdy locked box or sealed envelope that only the right secret key can open.</p>
                  </div>
                  <div className="rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-4">
                    <h3 className="font-disp text-[16px] font-bold text-[#071B35] mb-1">Authentication (Verified ID)</h3>
                    <p className="text-[14px] leading-relaxed">Establishes who or what you are genuinely speaking with before sharing sensitive data, confirming an online portal belongs to your real bank.</p>
                  </div>
                  <div className="rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-4">
                    <h3 className="font-disp text-[16px] font-bold text-[#071B35] mb-1">Digital Signature (Tamper Seal)</h3>
                    <p className="text-[14px] leading-relaxed">Functions like a tamper-evident handwritten signature, proving who approved a file and revealing whether a single character was altered.</p>
                  </div>
                </div>
                <FigureCard caption="Figure 2. Encryption protects secrecy during transit (Panel A), whereas digital signatures verify sender authenticity and file integrity (Panel B).">
                  <svg viewBox="0 0 660 228" className="w-full h-auto" role="img" aria-label="Encryption locked-box flow from sender to intended recipient and digital signature verification flow">
                    <text x="14" y="18" fill="#1262C5" fontSize="10" fontWeight="700">A. ENCRYPTION: KEEPING INFORMATION PRIVATE IN TRANSIT</text>
                    <rect x="14" y="28" width="132" height="72" rx="8" fill="#EAF4FC" stroke="#1262C5" />
                    <text x="80" y="57" textAnchor="middle" fill="#071B35" fontSize="11.5" fontWeight="600">Sender</text>
                    <text x="80" y="74" textAnchor="middle" fill="#243247" fontSize="9.2">Places readable data</text>
                    <text x="80" y="86" textAnchor="middle" fill="#243247" fontSize="9.2">into a locked box</text>
                    <line x1="146" y1="64" x2="214" y2="64" stroke="#1262C5" strokeWidth="2" markerEnd="url(#arrHtmlB)" />
                    <rect x="218" y="28" width="224" height="72" rx="8" fill="#071B35" />
                    <rect x="236" y="47" width="32" height="28" rx="4" fill="#13BCE5" />
                    <path d="M243 47 V40 C243 33 261 33 261 40 V47" fill="none" stroke="#FFFFFF" strokeWidth="2" />
                    <text x="348" y="57" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600">Protected Message</text>
                    <text x="348" y="74" textAnchor="middle" fill="#A8CBE8" fontSize="9.2">Scrambled content unreadable</text>
                    <text x="348" y="86" textAnchor="middle" fill="#A8CBE8" fontSize="9.2">to unauthorised observers</text>
                    <line x1="442" y1="64" x2="510" y2="64" stroke="#1262C5" strokeWidth="2" markerEnd="url(#arrHtmlB)" />
                    <rect x="514" y="28" width="132" height="72" rx="8" fill="#EAF4FC" stroke="#1262C5" />
                    <text x="580" y="57" textAnchor="middle" fill="#071B35" fontSize="11.5" fontWeight="600">Intended Recipient</text>
                    <text x="580" y="74" textAnchor="middle" fill="#243247" fontSize="9.2">Unlocks the box with</text>
                    <text x="580" y="86" textAnchor="middle" fill="#243247" fontSize="9.2">the matching secret key</text>
                    <line x1="14" y1="118" x2="646" y2="118" stroke="#DCE6F2" strokeWidth="1" />
                    <text x="14" y="138" fill="#1262C5" fontSize="10" fontWeight="700">B. DIGITAL SIGNATURE: PROVING SENDER AUTHENTICITY AND INTEGRITY</text>
                    <rect x="14" y="148" width="194" height="66" rx="8" fill="#FFFFFF" stroke="#13BCE5" />
                    <text x="111" y="173" textAnchor="middle" fill="#071B35" fontSize="10.8" fontWeight="600">1. Tamper-Evident Seal</text>
                    <text x="111" y="191" textAnchor="middle" fill="#243247" fontSize="9.2">Signed by author with private key</text>
                    <line x1="208" y1="181" x2="230" y2="181" stroke="#1262C5" strokeWidth="2" markerEnd="url(#arrHtmlB)" />
                    <rect x="234" y="148" width="194" height="66" rx="8" fill="#FFFFFF" stroke="#13BCE5" />
                    <text x="331" y="173" textAnchor="middle" fill="#071B35" fontSize="10.8" fontWeight="600">2. Alteration Detection</text>
                    <text x="331" y="191" textAnchor="middle" fill="#243247" fontSize="9.2">Even one changed word breaks seal</text>
                    <line x1="428" y1="181" x2="450" y2="181" stroke="#1262C5" strokeWidth="2" markerEnd="url(#arrHtmlB)" />
                    <rect x="454" y="148" width="192" height="66" rx="8" fill="#EAF4FC" stroke="#1262C5" />
                    <text x="550" y="173" textAnchor="middle" fill="#071B35" fontSize="10.8" fontWeight="600">3. Verified Origin</text>
                    <text x="550" y="191" textAnchor="middle" fill="#243247" fontSize="9.2">Proves identity (even if readable)</text>
                    <defs>
                      <marker id="arrHtmlB" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                        <path d="M0,0 L6,3 L0,6 Z" fill="#1262C5" />
                      </marker>
                    </defs>
                  </svg>
                </FigureCard>
                <p>
                  Different cryptographic methods perform distinct tasks.<Cite id="ref1" label="[1]" /> A public software update does not need secrecy while downloading, yet your laptop checks its <strong>digital signature</strong> to verify the update genuinely came from the manufacturer and was never modified. Conversely, when entering a bank password, your browser pairs authentication with <strong>encryption</strong> so observers on the network cannot read what you typed.
                </p>
              </section>

              {/* Chapter 3 */}
              <section id="chapter-03" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Chapter 03 &middot; Understanding Quantum Computing
                </p>
                <h2 className="font-disp text-[28px] font-bold text-[#071B35] mb-4">
                  What Is a Quantum Computer?
                </h2>
                <p>
                  Every smartphone, laptop, and corporate server processes information using microscopic switches called <strong>bits</strong>, each holding either a zero or a one. Combinations of billions of those switches allow ordinary computers to run banking ledgers, spreadsheets, and video streams reliably.
                </p>
                <p className="mt-3">
                  A <strong>quantum computer</strong> operates on completely different physical rules. Instead of standard switches, it stores information in <strong>quantum bits</strong>, known as <strong>qubits</strong>, built from physical systems governed by quantum mechanics. Rather than simply trying every possible answer at once (a common oversimplification), quantum algorithms arrange wave-like probabilities so wrong paths cancel out while useful answers stand out on specialised problem types.
                </p>
                <FigureCard caption="Figure 3. Classical computers operate on definite binary bits for everyday work, whereas quantum systems apply qubits to specialised scientific and mathematical tasks.">
                  <svg viewBox="0 0 660 220" className="w-full h-auto" role="img" aria-label="Comparison between classical computer bits and quantum computer qubits">
                    <rect x="12" y="12" width="305" height="196" rx="10" fill="#FFFFFF" stroke="#1262C5" strokeWidth="1.4" />
                    <rect x="12" y="12" width="305" height="34" rx="10" fill="#1262C5" />
                    <text x="164" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600">CLASSICAL COMPUTER (Everyday Systems)</text>
                    <rect x="50" y="64" width="60" height="34" rx="6" fill="#EAF4FC" stroke="#1262C5" />
                    <text x="80" y="86" textAnchor="middle" fill="#071B35" fontSize="13" fontWeight="700">Bit: 0</text>
                    <text x="164" y="86" textAnchor="middle" fill="#52647D" fontSize="11">OR</text>
                    <rect x="218" y="64" width="60" height="34" rx="6" fill="#071B35" />
                    <text x="248" y="86" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">Bit: 1</text>
                    <text x="164" y="122" textAnchor="middle" fill="#071B35" fontSize="10.2" fontWeight="600">Clear, definite switch states (0 or 1)</text>
                    <text x="164" y="144" textAnchor="middle" fill="#243247" fontSize="9.4">&bull; Banking apps, payroll, video calls &amp; web browsers</text>
                    <text x="164" y="160" textAnchor="middle" fill="#243247" fontSize="9.4">&bull; Reliable general-purpose daily workhorse</text>
                    <text x="164" y="182" textAnchor="middle" fill="#1262C5" fontSize="9.4" fontWeight="600">Remains essential for modern life</text>
                    <rect x="343" y="12" width="305" height="196" rx="10" fill="#071B35" />
                    <rect x="343" y="12" width="305" height="34" rx="10" fill="#13BCE5" />
                    <text x="495" y="34" textAnchor="middle" fill="#071B35" fontSize="12" fontWeight="700">QUANTUM COMPUTER (Specialised Lab Tool)</text>
                    <circle cx="495" cy="82" r="24" fill="none" stroke="#13BCE5" strokeWidth="1.6" />
                    <ellipse cx="495" cy="82" rx="24" ry="8" fill="none" stroke="#8DE4FA" strokeWidth="1.2" />
                    <circle cx="495" cy="82" r="4.5" fill="#FFFFFF" />
                    <text x="495" y="122" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="600">Qubits using quantum wave interference</text>
                    <text x="495" y="144" textAnchor="middle" fill="#DCE9F7" fontSize="9.4">&bull; Chemistry, materials science &amp; physics simulation</text>
                    <text x="495" y="160" textAnchor="middle" fill="#DCE9F7" fontSize="9.4">&bull; Specialised factoring &amp; mathematical problems</text>
                    <text x="495" y="182" textAnchor="middle" fill="#8DE4FA" fontSize="9.4" fontWeight="600">Works alongside classical systems, never replaces all</text>
                  </svg>
                </FigureCard>
                <p>
                  Because quantum computers act as specialised scientific tools rather than faster laptops, researchers expect them to serve specific fields alongside classical systems:<Cite id="ref12" label="[12]" /> medical and pharmaceutical research, materials discovery, scientific simulation, selected optimisation problems, and cryptographic research. They are <strong>not universally faster</strong> and will not replace conventional computers.
                </p>
              </section>

              {/* Chapter 4 */}
              <section id="chapter-04" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Chapter 04 &middot; The Cryptographic Challenge
                </p>
                <h2 className="font-disp text-[28px] font-bold text-[#071B35] mb-4">
                  Why Today&rsquo;s Digital Locks May Not Be Enough
                </h2>
                <p>
                  Much of the internet&rsquo;s everyday security relies on <strong>public-key cryptography</strong>,<Cite id="ref1" label="[1]" /> allowing two strangers, like your browser and a bank website, to verify identity and share a secret key over an open network. Prominent global standards such as <strong>RSA</strong> (Rivest-Shamir-Adleman) and <strong>Elliptic-Curve Cryptography (ECC)</strong> depend on mathematical puzzles that ordinary computers find extraordinarily slow to reverse. Think of a mechanical padlock designed to resist hand tools: if a fundamentally different industrial tool is developed years later, the same lock can lose its protective margin.
                </p>
                <FigureCard caption="Figure 4. The three-stage risk outlook: transitioning public-key safeguards before future large-scale quantum hardware reaches maturity.">
                  <svg viewBox="0 0 660 164" className="w-full h-auto" role="img" aria-label="Three stages: Today's cryptographic protection, future quantum capability, and need for updated protection">
                    <rect x="14" y="18" width="186" height="118" rx="10" fill="#EAF4FC" stroke="#1262C5" strokeWidth="1.4" />
                    <text x="107" y="44" textAnchor="middle" fill="#1262C5" fontSize="9" fontWeight="700">STAGE 1 &middot; PRESENT</text>
                    <text x="107" y="68" textAnchor="middle" fill="#071B35" fontSize="12" fontWeight="700">Today&rsquo;s Cryptographic</text>
                    <text x="107" y="84" textAnchor="middle" fill="#071B35" fontSize="12" fontWeight="700">Protection</text>
                    <text x="107" y="110" textAnchor="middle" fill="#243247" fontSize="9.2">RSA &amp; ECC protect websites,</text>
                    <text x="107" y="122" textAnchor="middle" fill="#243247" fontSize="9.2">apps, and emails reliably today.</text>
                    <line x1="202" y1="77" x2="232" y2="77" stroke="#1262C5" strokeWidth="2.2" markerEnd="url(#arrHtmlP5)" />
                    <rect x="237" y="18" width="186" height="118" rx="10" fill="#FFFFFF" stroke="#13BCE5" strokeWidth="1.6" />
                    <text x="330" y="44" textAnchor="middle" fill="#1262C5" fontSize="9" fontWeight="700">STAGE 2 &middot; HORIZON</text>
                    <text x="330" y="68" textAnchor="middle" fill="#071B35" fontSize="12" fontWeight="700">Future Quantum</text>
                    <text x="330" y="84" textAnchor="middle" fill="#071B35" fontSize="12" fontWeight="700">Capability</text>
                    <text x="330" y="110" textAnchor="middle" fill="#243247" fontSize="9.2">Large fault-tolerant machines</text>
                    <text x="330" y="122" textAnchor="middle" fill="#243247" fontSize="9.2">could solve these specific puzzles.</text>
                    <line x1="425" y1="77" x2="455" y2="77" stroke="#1262C5" strokeWidth="2.2" markerEnd="url(#arrHtmlP5)" />
                    <rect x="460" y="18" width="186" height="118" rx="10" fill="#071B35" />
                    <text x="553" y="44" textAnchor="middle" fill="#13BCE5" fontSize="9" fontWeight="700">STAGE 3 &middot; RESPONSE</text>
                    <text x="553" y="68" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">Need for Updated</text>
                    <text x="553" y="84" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">Protection</text>
                    <text x="553" y="110" textAnchor="middle" fill="#DCE9F7" fontSize="9.2">Transition complex systems early</text>
                    <text x="553" y="122" textAnchor="middle" fill="#DCE9F7" fontSize="9.2">before hardware matures.</text>
                    <defs>
                      <marker id="arrHtmlP5" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                        <path d="M0,0 L6,3 L0,6 Z" fill="#1262C5" />
                      </marker>
                    </defs>
                  </svg>
                </FigureCard>
                <p>
                  Established science shows that a sufficiently large, error-corrected machine, known as a <strong>cryptographically relevant quantum computer</strong>, could solve RSA and ECC puzzles efficiently.<Cite id="ref1" label="[1]" /><Cite id="ref8" label="[8]" /> <strong>Current experimental quantum hardware cannot break production banking encryption at scale</strong>, and quantum computing affects different cryptographic families differently.<Cite id="ref1" label="[1]" />
                </p>
                <div className="mt-5 rounded-r-xl border-l-4 border-[#1262C5] bg-[#EAF4FC] p-4 text-[#071B35]">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#1262C5]">Key Takeaway</p>
                  <p className="mt-1 font-medium">The timing remains uncertain, but the preparation challenge is real.</p>
                </div>
              </section>

              {/* Chapter 5 */}
              <section id="chapter-05" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Chapter 05 &middot; Long-Lived Information Risk
                </p>
                <h2 className="font-disp text-[28px] font-bold text-[#071B35] mb-4">
                  Steal Today. Decrypt Tomorrow.
                </h2>
                <p>
                  If large-scale quantum computers are not breaking encryption today, why prepare now? The central driver is <strong>Harvest Now, Decrypt Later (HNDL)</strong>.<Cite id="ref8" label="[8]" />
                </p>
                <div className="my-5 rounded-xl border border-[#C9DDF4] bg-[#F5F9FE] p-5">
                  <span className="inline-block rounded bg-[#071B35] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-white mb-2">
                    Illustrative Scenario &middot; Hypothetical Example
                  </span>
                  <p className="text-[15px] leading-relaxed">
                    Imagine a confidential hospital treatment record or sensitive corporate acquisition plan sent over public networks today. Even when encrypted with current locks, an unauthorised party captures and stores that scrambled traffic. Today, it remains unreadable. Years later, if older public-key protection weakens and sufficient captured data was retained, the attacker could attempt to recover the original contents.
                  </p>
                </div>
                <FigureCard caption="Figure 5. Harvest Now, Decrypt Later (HNDL): information intercepted today can face delayed exposure if its secrecy lifespan outlasts current cryptographic strength.">
                  <svg viewBox="0 0 660 155" className="w-full h-auto" role="img" aria-label="Harvest Now Decrypt Later three-phase timeline: Today data collected, intervening years retained, future potential decryption">
                    <line x1="40" y1="54" x2="620" y2="54" stroke="#1262C5" strokeWidth="3" />
                    <circle cx="105" cy="54" r="14" fill="#1262C5" />
                    <text x="105" y="58" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">1</text>
                    <circle cx="330" cy="54" r="14" fill="#13BCE5" />
                    <text x="330" y="58" textAnchor="middle" fill="#071B35" fontSize="11" fontWeight="700">2</text>
                    <circle cx="555" cy="54" r="14" fill="#071B35" />
                    <text x="555" y="58" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">3</text>
                    <text x="105" y="28" textAnchor="middle" fill="#1262C5" fontSize="10.5" fontWeight="700">TODAY</text>
                    <text x="330" y="28" textAnchor="middle" fill="#1262C5" fontSize="10.5" fontWeight="700">INTERVENING YEARS</text>
                    <text x="555" y="28" textAnchor="middle" fill="#071B35" fontSize="10.5" fontWeight="700">FUTURE</text>
                    <rect x="20" y="80" width="170" height="62" rx="8" fill="#EAF4FC" stroke="#1262C5" />
                    <text x="105" y="101" textAnchor="middle" fill="#071B35" fontSize="10.5" fontWeight="600">Data Collected</text>
                    <text x="105" y="118" textAnchor="middle" fill="#243247" fontSize="8.8">Unauthorised party intercepts</text>
                    <text x="105" y="130" textAnchor="middle" fill="#243247" fontSize="8.8">encrypted traffic over networks.</text>
                    <rect x="245" y="80" width="170" height="62" rx="8" fill="#FFFFFF" stroke="#13BCE5" />
                    <text x="330" y="101" textAnchor="middle" fill="#071B35" fontSize="10.5" fontWeight="600">Encrypted Data Retained</text>
                    <text x="330" y="118" textAnchor="middle" fill="#243247" fontSize="8.8">Data remains stored safely on</text>
                    <text x="330" y="130" textAnchor="middle" fill="#243247" fontSize="8.8">cheap long-term storage media.</text>
                    <rect x="470" y="80" width="170" height="62" rx="8" fill="#071B35" />
                    <text x="555" y="101" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600">Potential Decryption</text>
                    <text x="555" y="118" textAnchor="middle" fill="#DCE9F7" fontSize="8.8">Exposed if cryptography weakens</text>
                    <text x="555" y="130" textAnchor="middle" fill="#DCE9F7" fontSize="8.8">while secret still retains value.</text>
                  </svg>
                </FigureCard>
                <p>
                  No invented date predicts when a quantum attack will occur.<Cite id="ref8" label="[8]" /> However, long-confidentiality assets (<strong>medical records, government information, intellectual property, long-term financial archives, and personal identity records</strong>) warrant priority protection today.
                </p>
              </section>

              {/* Chapter 6 */}
              <section id="chapter-06" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Chapter 06 &middot; The Solution Path
                </p>
                <h2 className="font-disp text-[28px] font-bold text-[#071B35] mb-4">
                  What Is Post-Quantum Cryptography?
                </h2>
                <p>
                  <strong>Post-quantum cryptography (PQC)</strong> involves mathematical methods designed to resist known attacks from both conventional and quantum computers.<Cite id="ref1" label="[1]" /> Like upgrading a sturdy door lock to a reinforced modern lock built against a wider range of tools, PQC operates cleanly as software on ordinary laptops, smartphones, and servers; organisations do <strong>not</strong> need to purchase quantum computers.<Cite id="ref1" label="[1]" />
                </p>
                <FigureCard caption="Figure 6. Comparing traditional public-key locks with post-quantum cryptography: both operate on conventional hardware, while PQC adds resilience against known quantum algorithms.">
                  <svg viewBox="0 0 660 198" className="w-full h-auto" role="img" aria-label="Comparison between traditional public-key cryptography and post-quantum cryptography">
                    <rect x="14" y="12" width="302" height="174" rx="10" fill="#FFFFFF" stroke="#B7CAE0" />
                    <rect x="14" y="12" width="302" height="32" rx="10" fill="#52647D" />
                    <text x="165" y="33" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600">TRADITIONAL PUBLIC-KEY LOCKS</text>
                    <text x="34" y="68" fill="#071B35" fontSize="10" fontWeight="600">&bull; Mathematical basis: Factoring &amp; curves</text>
                    <text x="34" y="92" fill="#243247" fontSize="9.6">&bull; Conventional computers: Very strong today</text>
                    <text x="34" y="116" fill="#9E2626" fontSize="9.6" fontWeight="600">&bull; Large quantum systems: Known weakness</text>
                    <text x="34" y="140" fill="#243247" fontSize="9.6">&bull; Hardware required: Standard servers &amp; devices</text>
                    <text x="34" y="164" fill="#52647D" fontSize="9.2">Analogous to a strong mechanical lock before new tools</text>
                    <rect x="344" y="12" width="302" height="174" rx="10" fill="#EAF4FC" stroke="#1262C5" strokeWidth="1.6" />
                    <rect x="344" y="12" width="302" height="32" rx="10" fill="#1262C5" />
                    <text x="495" y="33" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600">POST-QUANTUM CRYPTOGRAPHY (PQC)</text>
                    <text x="364" y="68" fill="#071B35" fontSize="10" fontWeight="600">&bull; Mathematical basis: Lattices &amp; hash structures</text>
                    <text x="364" y="92" fill="#243247" fontSize="9.6">&bull; Conventional computers: Very strong today</text>
                    <text x="364" y="116" fill="#0B5F47" fontSize="9.6" fontWeight="600">&bull; Quantum systems: Engineered to resist known attacks</text>
                    <text x="364" y="140" fill="#071B35" fontSize="9.6" fontWeight="600">&bull; Hardware required: Ordinary servers &amp; phones</text>
                    <text x="364" y="164" fill="#1262C5" fontSize="9.2" fontWeight="600">Deployable now without waiting for quantum hardware</text>
                  </svg>
                </FigureCard>
                <p>
                  Transitioning spans software libraries, network protocols, certificates, hardware chips, and operational processes.<Cite id="ref7" label="[7]" /><Cite id="ref10" label="[10]" /> While many applications upgrade via software releases, legacy hardware may require planned renewal, and no cryptographic system is claimed to be unbreakable without rigorous implementation and periodic review.<Cite id="ref1" label="[1]" />
                </p>
              </section>

              {/* Chapter 7 */}
              <section id="chapter-07" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Chapter 07 &middot; International Standards &amp; Preparedness
                </p>
                <h2 className="font-disp text-[28px] font-bold text-[#071B35] mb-4">
                  The World Is Already Preparing
                </h2>
                <p>
                  In August 2024, the United States <strong>National Institute of Standards and Technology (NIST)</strong> published its first three finalised PQC standards:<Cite id="ref2" label="[2]" /> <strong>FIPS 203 (ML-KEM)</strong> for establishing shared secret keys securely,<Cite id="ref3" label="[3]" /> <strong>FIPS 204 (ML-DSA)</strong> for primary digital signatures,<Cite id="ref4" label="[4]" /> and <strong>FIPS 205 (SLH-DSA)</strong> as an alternative hash-based signature method.<Cite id="ref5" label="[5]" />
                </p>
                <FigureCard caption="Figure 7. Documented international preparedness milestones across India's National Quantum Mission, NIST standards (including IR 8547 transition guidance), and UK NCSC planning dates.">
                  <svg viewBox="0 0 660 112" className="w-full h-auto" role="img" aria-label="Timeline of international post-quantum preparedness milestones from 2023 through 2035">
                    <line x1="36" y1="58" x2="626" y2="58" stroke="#13BCE5" strokeWidth="2.5" />
                    {[
                      [68, "2023-2031", "India NQM", "National R&D programme"],
                      [178, "Aug 2024", "NIST Standards", "FIPS 203, 204 & 205"],
                      [292, "Mar 2025", "UK NCSC Guide", "Roadmap published"],
                      [406, "2028", "UK Phase 1", "Discovery & planning"],
                      [510, "2031", "UK Phase 2", "Priority migration"],
                      [606, "2035", "UK Target", "Migration completion"],
                    ].map(([x, yr, title, sub]) => (
                      <g key={title}>
                        <circle cx={x} cy="58" r="7" fill="#1262C5" stroke="#FFFFFF" strokeWidth="2" />
                        <rect x={x - 46} y="12" width="92" height="32" rx="6" fill="#071B35" />
                        <text x={x} y="32" textAnchor="middle" fill="#13BCE5" fontSize="10" fontWeight="700">{yr}</text>
                        <text x={x} y="82" textAnchor="middle" fill="#071B35" fontSize="9.5" fontWeight="700">{title}</text>
                        <text x={x} y="95" textAnchor="middle" fill="#52647D" fontSize="8.2">{sub}</text>
                      </g>
                    ))}
                  </svg>
                </FigureCard>
                <p>
                  Alongside NIST IR 8547 transition guidance<Cite id="ref6" label="[6]" /> and NCCoE implementation guides,<Cite id="ref7" label="[7]" /> the <strong>UK National Cyber Security Centre (NCSC)</strong> published illustrative planning milestones in March 2025 targeting discovery and planning by <strong>2028</strong>, priority upgrades by <strong>2031</strong>, and full completion by <strong>2035</strong>, explicitly framed as UK guidance rather than universal deadlines or quantum-attack forecasts.<Cite id="ref9" label="[9]" /> Globally, CISA,<Cite id="ref8" label="[8]" /> ENISA,<Cite id="ref10" label="[10]" /> and ITU<Cite id="ref11" label="[11]" /> coordinate readiness, while India&rsquo;s <strong>National Quantum Mission</strong> commits &#8377;6,003.65 crore (2023 to 2031) toward quantum science and communications.<Cite id="ref12" label="[12]" /> <em>(Public references do not imply endorsement of QuantZen.)</em>
                </p>
              </section>

              {/* Chapter 8 */}
              <section id="chapter-08" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Chapter 08 &middot; Sector Impact Overview
                </p>
                <h2 className="font-disp text-[28px] font-bold text-[#071B35] mb-4">
                  Who Needs to Prepare?
                </h2>
                <p>
                  Quantum readiness touches six core sectors, though urgency varies by system architecture, confidentiality horizon, and hardware lifecycle:<Cite id="ref8" label="[8]" /><Cite id="ref10" label="[10]" />
                </p>
                <div className="my-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {SECTORS.map((sec) => (
                    <div key={sec.name} className="rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-4">
                      <h3 className="font-disp text-[16px] font-bold text-[#071B35]">{sec.name}</h3>
                      <p className="mt-1 text-[14.5px]">{sec.focus}</p>
                      <p className="mt-2 text-[13px] font-medium text-[#1262C5]">{sec.example}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Chapter 9 */}
              <section id="chapter-09" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Chapter 09 &middot; Cryptographic Visibility &amp; Agility
                </p>
                <h2 className="font-disp text-[28px] font-bold text-[#071B35] mb-4">
                  You Cannot Protect What You Cannot See
                </h2>
                <p>
                  Before upgrading locks across a large office building, an operations manager must count every door and inspect each lock. In digital systems, <strong>cryptographic discovery</strong> creates a <strong>Cryptographic Bill of Materials (CBOM)</strong><Cite id="ref13" label="[13]" />: a structured inventory revealing where cryptography runs, which algorithms exist, which services depend on them, what requires investigation, and where priorities sit.<Cite id="ref7" label="[7]" /><Cite id="ref8" label="[8]" />
                </p>
                <FigureCard caption="Figure 8. Cryptographic Discovery and CBOM Pipeline feeding crypto-agility across modern organisations.">
                  <svg viewBox="0 0 658 108" className="w-full h-auto" role="img" aria-label="Five-stage pipeline: Discover, Inventory CBOM, Assess, Prioritise, Modernise">
                    {[
                      ["1. Discover", "Locate hidden locks", "#EAF4FC", "#071B35", "#243247"],
                      ["2. Inventory", "Build central CBOM", "#1262C5", "#FFFFFF", "#C9E6FF"],
                      ["3. Assess", "Check dependencies", "#EAF4FC", "#071B35", "#243247"],
                      ["4. Prioritise", "Rank data lifetime", "#EAF4FC", "#071B35", "#243247"],
                      ["5. Modernise", "Enable crypto-agility", "#071B35", "#FFFFFF", "#C9E6FF"],
                    ].map(([t, s, fill, tc, sc], i) => {
                      const x = 12 + i * 128;
                      return (
                        <g key={t}>
                          <rect x={x} y="18" width="114" height="72" rx="8" fill={fill} stroke="#1262C5" strokeWidth="1.2" />
                          <text x={x + 57} y="47" textAnchor="middle" fill={tc} fontSize="11" fontWeight="700">{t}</text>
                          <text x={x + 57} y="66" textAnchor="middle" fill={sc} fontSize="9">{s}</text>
                          {i < 4 && (
                            <line x1={x + 115} y1="54" x2={x + 126} y2="54" stroke="#1262C5" strokeWidth="2" markerEnd="url(#arrHtmlP10)" />
                          )}
                        </g>
                      );
                    })}
                    <defs>
                      <marker id="arrHtmlP10" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                        <path d="M0,0 L6,3 L0,6 Z" fill="#1262C5" />
                      </marker>
                    </defs>
                  </svg>
                </FigureCard>
                <p>
                  This visibility underpins <strong>crypto-agility</strong>: designing software so safeguards update cleanly without rebuilding entire platforms.<Cite id="ref10" label="[10]" /> Note that while automated discovery dramatically expands coverage, no tool automatically detects every custom or undocumented asset without human verification.
                </p>
              </section>

              {/* Chapter 10 */}
              <section id="chapter-10" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Chapter 10 &middot; Artificial Intelligence in Security Operations
                </p>
                <h2 className="font-disp text-[28px] font-bold text-[#071B35] mb-4">
                  How AI Can Help Protect the Digital World
                </h2>
                <p>
                  Modern environments generate far more security logs and updates than teams can sort manually. While ordinary AI answers single prompts, <strong>Agentic AI</strong> pursues defined goals across coordinated steps, using approved diagnostic tools, evaluating intermediate results, and proposing structured next checks.
                </p>
                <FigureCard caption="Figure 9. Agentic AI Security Workflow governed by human authorisation, controls and accountability.">
                  <svg viewBox="0 0 658 144" className="w-full h-auto" role="img" aria-label="Discover, Analyse, Recommend, Verify workflow beneath a human oversight and accountability layer">
                    <rect x="18" y="10" width="616" height="38" rx="8" fill="#071B35" />
                    <text x="326" y="33" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600">
                      HUMAN OVERSIGHT, AUTHORISATION &amp; ACCOUNTABILITY LAYER
                    </text>
                    {[
                      ["Discover", "Scan assets & patterns"],
                      ["Analyse", "Correlate risk context"],
                      ["Recommend", "Rank remediation path"],
                      ["Verify", "Confirm upgrade safety"],
                    ].map(([t, s], i) => {
                      const x = 18 + i * 160;
                      return (
                        <g key={t}>
                          <rect x={x} y="68" width="136" height="62" rx="8" fill="#FFFFFF" stroke="#1262C5" strokeWidth="1.4" />
                          <text x={x + 68} y="94" textAnchor="middle" fill="#071B35" fontSize="11.5" fontWeight="700">{t}</text>
                          <text x={x + 68} y="112" textAnchor="middle" fill="#243247" fontSize="9">{s}</text>
                          <line x1={x + 68} y1="48" x2={x + 68} y2="67" stroke="#13BCE5" strokeWidth="1.6" strokeDasharray="3 2" />
                          {i < 3 && (
                            <line x1={x + 137} y1="99" x2={x + 158} y2="99" stroke="#1262C5" strokeWidth="2" markerEnd="url(#arrHtmlP11)" />
                          )}
                        </g>
                      );
                    })}
                    <defs>
                      <marker id="arrHtmlP11" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                        <path d="M0,0 L6,3 L0,6 Z" fill="#1262C5" />
                      </marker>
                    </defs>
                  </svg>
                </FigureCard>
                <p>
                  Used responsibly, AI helps discover weaknesses, analyse large datasets, prioritise risks, suggest remediation options, compile verification evidence, and support continuous checks. Crucially, <strong>AI does not independently guarantee cybersecurity</strong>: models can make mistakes, findings require validation, testing requires strict authorisation, confidential secrets stay protected, and human judgement remains decisive.
                </p>
              </section>

              {/* Chapter 11 */}
              <section id="chapter-11" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Chapter 11 &middot; Practical Organisational Roadmap
                </p>
                <h2 className="font-disp text-[28px] font-bold text-[#071B35] mb-4">
                  The Journey Towards Quantum-Safe Security
                </h2>
                <p>
                  A calm, phased migration sequence<Cite id="ref7" label="[7]" /><Cite id="ref8" label="[8]" /><Cite id="ref9" label="[9]" /> guides organisations without costly disruption: <strong>1. Understand</strong> (educate leadership), <strong>2. Discover</strong> (map cryptographic assets), <strong>3. Prioritise</strong> (protect critical &amp; long-lived data), <strong>4. Plan</strong> (coordinate with technology vendors), <strong>5. Test &amp; Migrate</strong> (validate in controlled tests before phased rollout), and <strong>6. Verify &amp; Monitor</strong> (maintain audit evidence and adapt over time). Migration timelines vary naturally across organisations.
                </p>
                <div className="my-5 rounded-2xl border border-[#DCE6F2] bg-[#EAF4FC] p-5">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#1262C5] mb-2">
                    Executive &amp; Board Readiness Checklist
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 text-[15px] text-[#071B35]">
                    <li>Who across leadership is accountable for cryptographic security?</li>
                    <li>Do we know everywhere cryptography is currently used?</li>
                    <li>Which sensitive information must remain confidential for many years?</li>
                    <li>Have we discussed post-quantum readiness roadmaps with our vendors?</li>
                    <li>Do we have a controlled migration and testing plan?</li>
                  </ul>
                </div>
              </section>

              {/* Chapter 12 */}
              <section id="chapter-12" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Chapter 12 &middot; Separating Evidence From Hype
                </p>
                <h2 className="font-disp text-[28px] font-bold text-[#071B35] mb-4">
                  Myths and Facts
                </h2>
                <div className="space-y-3">
                  {MYTHS_AND_FACTS.map((item) => (
                    <div key={item.num} className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="rounded-xl border border-rose-200 border-l-4 border-l-rose-600 bg-rose-50/50 p-4">
                        <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.1em] text-rose-700">
                          Myth {item.num}
                        </span>
                        <p className="mt-1 font-semibold text-[14.5px] text-[#071B35]">{item.myth}</p>
                      </div>
                      <div className="rounded-xl border border-sky-200 border-l-4 border-l-[#1262C5] bg-[#F4FAFF] p-4">
                        <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#1262C5]">
                          Fact {item.num}
                        </span>
                        <p className="mt-1 font-semibold text-[14.5px] text-[#071B35]">{item.factTitle}</p>
                        <p className="mt-1 text-[13.5px] leading-relaxed text-[#243247]">{item.factBody}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Chapter 13: Dedicated QuantZen Page */}
              <section id="chapter-13" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Chapter 13 &middot; Platform Overview
                </p>
                <h2 className="font-disp text-[28px] font-bold text-[#071B35] mb-4">
                  The Autonomous Agentic AI Platform for Post-Quantum Cybersecurity
                </h2>
                <p>
                  <strong>QuantZen&trade;</strong> is being developed by <strong>QuantNexus Technology Private Limited</strong> in Bengaluru, India, uniting cryptographic intelligence, guided agentic AI security workflows, quantum-readiness assessment, and migration planning inside trusted organisational perimeters across banking, fintech, enterprise software, telecom, embedded systems, IoT, and critical infrastructure. Deep embedded hardware integrations develop progressively alongside partner pilots.
                </p>
                <FigureCard caption="Figure 10. QuantZen's Verify → Route → Prove architecture maps discovery visibility into safe migration pathways and verifiable assurance.">
                  <svg viewBox="0 0 660 156" className="w-full h-auto" role="img" aria-label="QuantZen three-stage architecture: Verify, Route, Prove">
                    <rect x="12" y="14" width="196" height="126" rx="10" fill="#EAF4FC" stroke="#1262C5" strokeWidth="1.5" />
                    <text x="110" y="39" textAnchor="middle" fill="#1262C5" fontSize="9" fontWeight="700">STAGE 1</text>
                    <text x="110" y="61" textAnchor="middle" fill="#071B35" fontSize="16" fontWeight="700">VERIFY</text>
                    <text x="110" y="84" textAnchor="middle" fill="#243247" fontSize="9.4">Discover cryptographic assets,</text>
                    <text x="110" y="98" textAnchor="middle" fill="#243247" fontSize="9.4">dependencies, and security</text>
                    <text x="110" y="112" textAnchor="middle" fill="#243247" fontSize="9.4">risks in private environments.</text>
                    <line x1="210" y1="77" x2="230" y2="77" stroke="#1262C5" strokeWidth="2.4" markerEnd="url(#arrHtmlP14)" />
                    <rect x="234" y="14" width="196" height="126" rx="10" fill="#1262C5" />
                    <text x="332" y="39" textAnchor="middle" fill="#A8D8FF" fontSize="9" fontWeight="700">STAGE 2</text>
                    <text x="332" y="61" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="700">ROUTE</text>
                    <text x="332" y="84" textAnchor="middle" fill="#EAF4FC" fontSize="9.4">Assess crypto-agility readiness</text>
                    <text x="332" y="98" textAnchor="middle" fill="#EAF4FC" fontSize="9.4">and help identify safe migration</text>
                    <text x="332" y="112" textAnchor="middle" fill="#EAF4FC" fontSize="9.4">and remediation pathways.</text>
                    <line x1="432" y1="77" x2="452" y2="77" stroke="#13BCE5" strokeWidth="2.4" markerEnd="url(#arrHtmlP14)" />
                    <rect x="456" y="14" width="192" height="126" rx="10" fill="#071B35" />
                    <text x="552" y="39" textAnchor="middle" fill="#13BCE5" fontSize="9" fontWeight="700">STAGE 3</text>
                    <text x="552" y="61" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="700">PROVE</text>
                    <text x="552" y="84" textAnchor="middle" fill="#DCE9F7" fontSize="9.4">Support verification checks,</text>
                    <text x="552" y="98" textAnchor="middle" fill="#DCE9F7" fontSize="9.4">tamper-evident security records,</text>
                    <text x="552" y="112" textAnchor="middle" fill="#DCE9F7" fontSize="9.4">and governance assurance.</text>
                    <defs>
                      <marker id="arrHtmlP14" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                        <path d="M0,0 L6,3 L0,6 Z" fill="#1262C5" />
                      </marker>
                    </defs>
                  </svg>
                </FigureCard>

                <div className="my-5 rounded-2xl border border-[#DCE6F2] bg-[#F8FBFF] p-5">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#071B35] mb-3 inline-flex items-center gap-2">
                    <ShieldCheck size={15} className="text-[#1262C5]" />
                    Verified Corporate Credentials &amp; Management System Scope
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="rounded-xl border border-[#DCE6F2] bg-white p-2.5 text-center">
                      <img src="/badge-patent.png" alt="Indian Patent Application No. 202641078837 badge" className="h-12 w-full object-contain" />
                      <p className="mt-1.5 text-[11.5px] font-semibold text-[#071B35]">Patent App. 202641078837</p>
                    </div>
                    <div className="rounded-xl border border-[#DCE6F2] bg-white p-2.5 text-center">
                      <img src="/badge-iso9001.png" alt="ISO 9001:2015 Certificate No. E20260852167 badge" className="h-12 w-full object-contain" />
                      <p className="mt-1.5 text-[11.5px] font-semibold text-[#071B35]">ISO 9001:2015 (E20260852167)</p>
                    </div>
                    <div className="rounded-xl border border-[#DCE6F2] bg-white p-2.5 text-center">
                      <img src="/badge-iso27001.png" alt="ISO/IEC 27001:2022 Certificate No. ECI/2608/4684 badge" className="h-12 w-full object-contain" />
                      <p className="mt-1.5 text-[11.5px] font-semibold text-[#071B35]">ISO/IEC 27001:2022 (ECI/2608/4684)</p>
                    </div>
                    <div className="rounded-xl border border-[#DCE6F2] bg-white p-2.5 text-center">
                      <img src="/badge-dpiit.png" alt="DPIIT Startup Recognition Certificate No. DIPP285619 badge" className="h-12 w-full object-contain" />
                      <p className="mt-1.5 text-[11.5px] font-semibold text-[#071B35]">DPIIT Startup (DIPP285619)</p>
                    </div>
                  </div>
                  <p className="mt-3 text-[12.5px] leading-relaxed text-[#52647D]">
                    ISO 9001:2015 and ISO/IEC 27001:2022 certifications cover QuantNexus Technology Private Limited&rsquo;s organisational quality and information security management systems and do not represent product security certification of QuantZen software. Explore the future of cybersecurity at{" "}
                    <Link to="/" className="font-semibold text-[#1262C5] hover:underline">www.quantzenpqc.com</Link>.
                  </p>
                </div>
              </section>

              {/* Glossary & References */}
              <section id="glossary" className="scroll-mt-24">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                  Chapter 14 &middot; Reference Guide
                </p>
                <h2 className="font-disp text-[28px] font-bold text-[#071B35] mb-4">
                  Knowledge Is the First Step Towards Security
                </h2>

                <h3 className="font-disp text-[19px] font-bold text-[#071B35] mb-3">Plain-English Glossary</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {GLOSSARY.map(([term, defn]) => (
                    <div key={term} className="rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-3.5 text-[13.5px] leading-relaxed">
                      <strong className="text-[#071B35]">{term}:</strong> {defn}
                    </div>
                  ))}
                </div>

                <h3 className="font-disp text-[19px] font-bold text-[#071B35] mb-3">Primary Verified Sources</h3>
                <ul className="space-y-2 text-[14px]">
                  {REFERENCES.map((ref) => (
                    <li key={ref.id} id={ref.id} className="scroll-mt-24">
                      <span className="font-mono font-bold text-[#1262C5] mr-1.5">{ref.num}</span>
                      <span>{ref.label}: </span>
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#1262C5] underline [overflow-wrap:anywhere]"
                      >
                        {ref.url}
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-5 text-[13.5px] leading-relaxed text-[#243247]">
                  <p>
                    <strong>Publication:</strong> QuantZen Knowledge Series · Whitepaper 001: <em>The Quantum Era: Understanding the Future of Digital Security</em> (November 2026 Edition) &middot; Authored &amp; Reviewed by <strong>QuantNexus Technology Private Limited Research Team</strong> &middot; <a href="https://www.quantzenpqc.com/" className="text-[#1262C5] underline">www.quantzenpqc.com</a>
                  </p>
                  <p className="mt-2 text-[#52647D]">
                    <strong>Educational Disclaimer:</strong> This whitepaper is provided for general educational purposes. It does not constitute legal, regulatory or organisation-specific security advice. Technology standards and security recommendations may evolve over time.
                  </p>
                  <p className="mt-3 font-medium text-[#071B35]">
                    &ldquo;The future of digital security begins with understanding the risks, preparing responsibly and building systems that can adapt.&rdquo;
                  </p>
                </div>

                {/* Related Educational Resources */}
                <div className="mt-8 rounded-2xl border border-[#DCE6F2] bg-[#EAF4FC] p-5">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#1262C5] mb-3">
                    Related Educational Resources &amp; Interactive Tools
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <Link to="/resources/whitepapers" className="rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline">
                      All Published Whitepapers &rarr;
                    </Link>
                    <Link to="/resources/whitepapers/why-iot-manufacturers-need-cryptographic-bill-of-materials" className="rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline">
                      Whitepaper 002: Why IoT Manufacturers Need a CBOM &rarr;
                    </Link>
                    <Link to="/knowledge/what-is-post-quantum-cryptography" className="rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline">
                      What Is Post-Quantum Cryptography? &rarr;
                    </Link>
                    <Link to="/knowledge/harvest-now-decrypt-later" className="rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline">
                      Harvest Now, Decrypt Later Guide &rarr;
                    </Link>
                    <Link to="/tools/quantum-readiness-assessment" className="rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline">
                      Free Quantum Readiness Assessment &rarr;
                    </Link>
                    <Link to="/tools/cbom-explorer" className="rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline">
                      Explore Sample CBOM &rarr;
                    </Link>
                    <Link to="/contact" className="rounded-lg bg-[#071B35] px-3.5 py-2 text-[13px] font-semibold text-white hover:bg-[#1262C5] no-underline">
                      Optional Enterprise Enquiry &rarr;
                    </Link>
                  </div>
                </div>
              </section>

              <CtaBand
                eyebrow="QuantZen™ by QuantNexus"
                heading="Ready to explore practical cryptographic discovery?"
                body="Download the complete 15-page PDF edition or try our free interactive Quantum Readiness Assessment via verified email delivery."
                ctaLabel="Request Enterprise Briefing →"
              />
            </article>
          </div>
        </Wrap>
      </Section>
      </WhitepaperContentGate>
    </>
  );
}
