import { Link } from "react-router-dom";
import {
  Download,
  Lock,
  BookOpen,
  Clock,
  Calendar,
  ArrowRight,
  ShieldCheck,
  Shield,
  AlertTriangle,
} from "lucide-react";
import PageMeta from "../components/PageMeta";
import Wrap from "../components/Wrap";
import Section from "../components/Section";
import CtaBand from "../components/CtaBand";
import WhitepaperContentGate from "../components/WhitepaperContentGate";
import { WHITEPAPERS } from "../data/whitepapersData";
import { trackEvent } from "../lib/analytics";
import { useWhitepaperDownload } from "../context/WhitepaperDownloadContext";

const WP = WHITEPAPERS.find((w) => w.number === "015");
const PAGE_URL = `https://www.quantzenpqc.com${WP.path}`;

const TOC_ITEMS = [
  { id: "live-incidents", num: "01", label: "Live Ransomware & Breaches" },
  { id: "pqc-warnings", num: "02", label: "Dec 2026 Quantum & AI Reports" },
  { id: "how-quantzen-helps", num: "03", label: "How QuantZen Helps" },
  { id: "action-checklist", num: "04", label: "5-Step Plan & Glossary" },
  { id: "sources", num: "05", label: "Public Sources Reviewed" },
];

const INCIDENT_ROWS = [
  [
    "Woolworths (Australia)",
    "A cyberattack disrupted online shopping apps and compromised roughly 14 million customer loyalty records.",
    "Retail and customer databases are prime targets for data theft.",
  ],
  [
    "LG Energy Solution",
    "An intrusion forced the battery maker to isolate networks and temporarily halt 15 factories across 6 countries.",
    "One network weakness can stop physical factories worldwide.",
  ],
  [
    "Deloitte & Quest",
    "Payroll data for ~390,000 Deloitte staff and medical records for ~2.45 million Quest patients were exposed.",
    "Personal ID, health, and payroll records stay valuable for decades.",
  ],
  [
    "AI-Powered Exploits",
    "Attackers used automated AI tools to exploit legacy software bugs in minutes, including a US DOJ system breach.",
    "Teams can no longer wait months to find and patch weak spots.",
  ],
  [
    "Akira Takedown (Dec 9)",
    "Police across 12 countries (Europol and FBI) seized servers and crypto wallets used by the Akira ransomware gang.",
    "Global cooperation helps, yet new crime groups quickly take over.",
  ],
];

const PQC_REPORT_ROWS = [
  [
    "NSA Advisory (Dec 2)",
    "Urged government and defense teams to speed up switching to quantum-safe standards (CNSA 2.0) after AI research found new weaknesses in older math.",
    "Start replacing old encryption keys and network links now, not in 2030.",
  ],
  [
    "NIST Standards Update",
    "Confirmed its new quantum-safe locks (ML-KEM and ML-DSA) remain strong and signaled faster retirement dates for older RSA and ECC locks.",
    "Use NIST-approved algorithms as the standard target for upgrades.",
  ],
  [
    "CERT-In Advisory (Dec 4)",
    "India's national cyber agency issued critical alert CIAD-2026-0063 warning against AI + quantum threats and Harvest Now, Decrypt Later attacks.",
    "Make a full list of all encryption used today and plan hybrid upgrades.",
  ],
  [
    "RBI Q-SAFE Report (Dec 9)",
    "India's central bank released 21 recommendations (the SETU framework) for banks and fintechs to build quantum-safe payment and banking systems.",
    "Banks must build a cryptographic inventory (CBOM) and test vendor readiness.",
  ],
  [
    "NidhiNetra Drill & 6-Hr Rule",
    "Over 400 Indian financial firms drilled against AI cyberattacks and ransomware; RBI rules require reporting major incidents within 6 hours.",
    "Keep continuous monitoring and clear incident logs ready at all times.",
  ],
];

const CHECKLIST_ITEMS = [
  [
    "1. Lock Down Everyday Entry Points",
    "Turn on phishing-resistant MFA, test offline backups regularly, and patch internet-facing servers immediately so ransomware groups cannot walk in.",
  ],
  [
    "2. List All Encryption & Keys (CBOM)",
    "Know every app, API, vendor binary, and cloud certificate in your organization before an incident or audit forces you to scramble.",
  ],
  [
    "3. Remove Hardcoded Secrets & Weak Randomness",
    "Never store passwords or private keys inside source code, and fix weak random number generators that weaken logins and encryption.",
  ],
  [
    "4. Test Quantum-Safe Locks in a Sandbox First",
    "Adopt NIST ML-KEM and ML-DSA using hybrid mode alongside current locks, and test buffer sizes in a sandbox so live services never drop.",
  ],
  [
    "5. Keep Continuous Checks & 6-Hour Logs Ready",
    "Monitor public APIs continuously and keep tamper-proof evidence ready for CERT-In, RBI, DPDP, and international security reviews.",
  ],
];

const GLOSSARY_ITEMS = [
  [
    "Ransomware Extortion:",
    "Attackers steal private data and threaten to leak it online unless paid, even if you have backups.",
  ],
  [
    "Steal Today, Unlock Later:",
    "Saving stolen encrypted data now so future quantum computers can break the old lock later.",
  ],
  [
    "CBOM (Crypto Inventory):",
    "A clear list of every encryption method, key, and certificate hidden inside your software and cloud.",
  ],
  [
    "Post-Quantum Encryption (PQC):",
    "New NIST-approved digital locks (ML-KEM and ML-DSA) designed to resist both normal and quantum computers.",
  ],
  [
    "Sandbox Testing:",
    "Testing software fixes inside a locked, isolated copy so live customer systems never crash.",
  ],
  [
    "Tamper-Proof Audit Log:",
    "A chained digital record proving when systems were checked, fixed, and verified for regulators.",
  ],
];

const REFERENCES = [
  {
    id: "ref-1",
    num: "[1]",
    label: "ransomware.live: Real-time Ransomware Victim & Group Tracker (Dec 17-20, 2026 live feed)",
    url: "https://www.ransomware.live/",
  },
  {
    id: "ref-2",
    num: "[2]",
    label: "BleepingComputer: Dec 2026 Breach, AI Exploit & Payment Rate Reports",
    url: "https://www.bleepingcomputer.com/",
  },
  {
    id: "ref-3",
    num: "[3]",
    label: "The Hacker News: Global Corporate Incident Summaries (Dec 2026)",
    url: "https://thehackernews.com/",
  },
  {
    id: "ref-4",
    num: "[4]",
    label: "CISA Known Exploited Vulnerabilities (KEV) Catalog",
    url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
  },
  {
    id: "ref-5",
    num: "[5]",
    label: "Europol & FBI Joint Operation: 12-Country Takedown of Akira Ransomware (Dec 9, 2026)",
    url: "https://www.europol.europa.eu/media-press/newsroom",
  },
  {
    id: "ref-6",
    num: "[6]",
    label: "US NSA Advisory: Immediate Actions to Push Toward Post-Quantum CNSA 2.0 (Dec 2, 2026)",
    url: "https://www.nsa.gov/Cybersecurity/Post-Quantum-Cybersecurity-Resources/",
  },
  {
    id: "ref-7",
    num: "[7]",
    label: "CERT-In Advisory CIAD-2026-0063: Cryptographic Security in the Era of AI & Quantum (Dec 4, 2026)",
    url: "https://www.cert-in.org.in/",
  },
  {
    id: "ref-8",
    num: "[8]",
    label: "NIST Post-Quantum Cryptography Standards (FIPS 203 ML-KEM & FIPS 204 ML-DSA)",
    url: "https://csrc.nist.gov/projects/post-quantum-cryptography",
  },
  {
    id: "ref-9",
    num: "[9]",
    label: "Reserve Bank of India (RBI): Q-SAFE Expert Committee SETU Framework Report (Dec 9, 2026)",
    url: "https://www.rbi.org.in/",
  },
  {
    id: "ref-10",
    num: "[10]",
    label: "PIB / CERT-In: Cyber NidhiNetra-2026 BFSI Exercise & 6-Hour Reporting Rules (Dec 2026)",
    url: "https://www.pib.gov.in/",
  },
];

function DiagramFrame({ caption, children }) {
  return (
    <figure className="my-7 rounded-2xl border border-[#DCE6F2] bg-[#F8FBFF] p-4 sm:p-6">
      <p className="sm:hidden mb-2 font-mono text-[10.5px] text-slate-500">
        &larr; Swipe diagram horizontally &rarr;
      </p>
      <div className="w-full overflow-x-auto [-webkit-overflow-scrolling:touch] [&_svg]:min-w-[540px] sm:[&_svg]:min-w-0">
        {children}
      </div>
      <figcaption className="mt-3 text-center text-[13px] leading-snug text-[#4A5D78]">
        {caption}
      </figcaption>
    </figure>
  );
}

export default function WhitepaperCyberIncidentPqcBriefDec2026() {
  const { openDownloadModal } = useWhitepaperDownload();

  const trackDownload = (location) => {
    trackEvent("whitepaper_download", {
      whitepaper_number: WP.number,
      slug: WP.slug,
      location,
    });
    openDownloadModal(WP, `wp015_${location}`);
  };

  const linkedinShare = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(PAGE_URL)}`;
  const xShare = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    "Global Cyber Incident & Post-Quantum Threat Briefing (December 2026): 5-Page Plain-Language Report on Active Ransomware, Major Breaches & PQC Warnings (QuantZen Whitepaper 015)"
  )}&url=${encodeURIComponent(PAGE_URL)}`;

  return (
    <>
      <PageMeta
        path={WP.path}
        title={WP.seoTitle}
        exactTitle={true}
        description={WP.seoDescription}
        ogType="article"
        ogImage={WP.ogImage}
        schemaType="Article"
        authorKey="researchTeam"
        datePublished={WP.publishedAt}
        dateModified={WP.updatedAt}
        headline={WP.headline}
        breadcrumbs={[
          { name: "Published Whitepapers", path: "/resources/whitepapers" },
          { name: "Whitepaper 015 · Cyber Incident & PQC Briefing (Dec 2026)", path: WP.path },
        ]}
      />

      {/* Publication Hero */}
      <Section className="bg-[#071B35] text-white border-b border-[#1262C5]/30">
        <Wrap>
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 font-mono text-[11.5px] text-sky-200/80"
          >
            <Link to="/" className="hover:text-white no-underline">
              Home
            </Link>
            <span>/</span>
            <Link to="/resources/whitepapers" className="hover:text-white no-underline">
              Published Whitepapers
            </Link>
            <span>/</span>
            <span className="text-[#13BCE5]">Whitepaper 015: Cyber Incident &amp; PQC Briefing</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-4 mb-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#13BCE5]/40 bg-[#1262C5]/25 px-3.5 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#8DE4FA]">
                  <Shield size={13} className="text-[#13BCE5]" />
                  QuantZen Knowledge Series &middot; Whitepaper 015
                </span>
              </div>

              <h1 className="font-disp text-[29px] sm:text-[39px] font-bold tracking-[-0.025em] leading-[1.1] text-white">
                Global Cyber Incident &amp; Post-Quantum Threat Briefing: December 2026
                <span className="block mt-2.5 text-[18px] sm:text-[21px] font-medium text-[#13BCE5]">
                  A Plain-Language Guide to Active Ransomware Attacks, Major Data Breaches, Urgent
                  Quantum Security Reports, and Practical Protection
                </span>
              </h1>

              <p className="mt-4 max-w-[650px] text-[15.5px] leading-relaxed text-slate-200">
                A short 5-page awareness report written in plain English. Track live ransomware
                activity from ransomware.live, major December 2026 breaches, and urgent quantum
                warnings from NSA, NIST, CERT-In, and RBI, plus how QuantZen helps protect teams.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-sky-100/90">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={14} className="text-[#13BCE5]" />
                  {WP.edition}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={14} className="text-[#13BCE5]" />
                  {WP.readTime} &middot; 5-page plain-language briefing
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen size={14} className="text-[#13BCE5]" />
                  Email &amp; PDF edition
                </span>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => trackDownload("hero_unlock")}
                  className="inline-flex items-center gap-2 rounded-full bg-[#13BCE5] hover:bg-[#3ad0f4] px-6 py-3 text-[14px] font-semibold text-[#071B35] border-0 cursor-pointer shadow-sm transition-colors"
                >
                  <Lock size={16} />
                  <span>Unlock Full WhitePaper</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#13BCE5]/35 bg-white p-2 shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
                <img
                  src="/QuantZen_Whitepaper_015_Cover.png"
                  alt="QuantZen Whitepaper 015 cover summarizing December 2026 ransomware incidents, PQC advisories, and QuantZen Verify, Route, and Prove protection"
                  width="1600"
                  height="840"
                  className="w-full h-auto rounded-xl block"
                />
                <div className="px-3 py-2.5 flex items-center justify-between text-[12px] text-[#4A5D78]">
                  <span className="font-semibold text-[#071B35]">Edition 1.0 &middot; 5 Pages</span>
                  <span className="font-mono text-[#1262C5]">Plain Language &middot; Threat Brief</span>
                </div>
              </div>
            </div>
          </div>
        </Wrap>
      </Section>

      {/* Main Article & Sticky TOC */}
      <WhitepaperContentGate whitepaper={WP}>
        <Section className="bg-white">
          <Wrap>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-5">
                <div className="rounded-2xl border border-[#DCE6F2] bg-[#F8FBFF] p-5">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#1262C5] mb-3">
                    Table of Contents
                  </p>
                  <ol className="space-y-1.5 text-[13px] list-none m-0 p-0">
                    {TOC_ITEMS.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="flex items-start gap-2 rounded-lg px-2 py-1.5 text-[#243247] hover:bg-[#EAF4FC] hover:text-[#1262C5] no-underline transition-colors"
                        >
                          <span className="font-mono text-[11px] font-bold text-[#1262C5] shrink-0 mt-0.5">
                            {item.num}
                          </span>
                          <span className="leading-snug">{item.label}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="rounded-2xl border border-[#DCE6F2] bg-white p-5 space-y-3">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#071B35] m-0">
                    Download &amp; Share
                  </p>
                  <button
                    type="button"
                    onClick={() => trackDownload("sidebar_download")}
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#071B35] hover:bg-[#1262C5] px-4 py-2.5 text-[13px] font-semibold text-white border-0 cursor-pointer transition-colors"
                  >
                    <Download size={14} />
                    <span>Download 5-Page PDF</span>
                  </button>
                  <div className="flex gap-2">
                    <a
                      href={linkedinShare}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center rounded-lg border border-slate-200 py-2 text-[12px] font-semibold text-slate-700 hover:border-[#1262C5] hover:text-[#1262C5] no-underline"
                    >
                      LinkedIn
                    </a>
                    <a
                      href={xShare}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center rounded-lg border border-slate-200 py-2 text-[12px] font-semibold text-slate-700 hover:border-[#1262C5] hover:text-[#1262C5] no-underline"
                    >
                      Post on X
                    </a>
                  </div>
                </div>
              </aside>

              <article className="lg:col-span-9 max-w-none space-y-12 text-[#243247] leading-relaxed">
                {/* 01 Live Incidents */}
                <section id="live-incidents" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 01 &middot; Global Incident Snapshot (December 2026)
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    What Is Happening Now: Ransomware Surges &amp; Major Breaches
                  </h2>
                  <div className="border-l-4 border-[#13BCE5] pl-4 py-1 my-5 text-[16.5px] font-medium text-[#0F2340]">
                    Even when organizations have good backups, modern attackers do not just lock
                    computers. They quietly copy sensitive files first and threaten to leak them
                    online unless a ransom is paid.
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
                    <div className="rounded-xl bg-[#071B35] p-5 text-white">
                      <p className="font-disp text-[26px] font-bold text-[#13BCE5] m-0">
                        100 Victims
                      </p>
                      <p className="mt-1 text-[13.5px] text-sky-100 m-0">
                        New extortion claims logged on ransomware.live in just 4 days (Dec 17 to Dec
                        20, 2026).
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#071B35] p-5 text-white">
                      <p className="font-disp text-[26px] font-bold text-[#13BCE5] m-0">12,000+</p>
                      <p className="mt-1 text-[13.5px] text-sky-100 m-0">
                        Total leak-site claims tracked across 2026, roughly 40% higher than the year
                        before.
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#071B35] p-5 text-white">
                      <p className="font-disp text-[26px] font-bold text-[#13BCE5] m-0">
                        ~28% Paid
                      </p>
                      <p className="mt-1 text-[13.5px] text-sky-100 m-0">
                        Fewer victims pay ransoms today, pushing criminals to steal and leak private
                        data instead.
                      </p>
                    </div>
                  </div>
                  <p className="mb-5">
                    Live monitoring on <strong>ransomware.live</strong> between December 17 and
                    December 20, 2026 shows active groups such as <strong>MedusaLocker</strong>,{" "}
                    <strong>Rhysida</strong>, <strong>Ven0m</strong>, and <strong>LockBit5</strong>{" "}
                    hitting everyday businesses across the United States, Europe, the UK, Latin
                    America, and Asia. The most targeted industries in that window were Professional
                    Services, Technology, Financial Services, Government &amp; Defense,
                    Manufacturing, and Education.
                  </p>
                  <div className="overflow-x-auto rounded-xl border border-[#DCE6F2]">
                    <table className="w-full border-collapse text-left text-[13.5px]">
                      <thead className="bg-[#071B35] text-white">
                        <tr>
                          <th className="p-3 font-semibold">Recent Dec 2026 Event</th>
                          <th className="p-3 font-semibold">What Happened in Plain Language</th>
                          <th className="p-3 font-semibold">Key Lesson for Everyone</th>
                        </tr>
                      </thead>
                      <tbody>
                        {INCIDENT_ROWS.map(([evt, what, lesson]) => (
                          <tr key={evt} className="border-t border-[#DCE6F2] even:bg-[#F8FBFF]">
                            <td className="p-3 font-semibold text-[#071B35]">{evt}</td>
                            <td className="p-3">{what}</td>
                            <td className="p-3">{lesson}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* 02 Quantum & AI Warnings */}
                <section id="pqc-warnings" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 02 &middot; Why Governments Issued Urgent Warnings in December 2026
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    Why Everyone Is Talking About Post-Quantum Security Now
                  </h2>
                  <p className="mb-5">
                    Most websites, banks, and apps still rely on older digital locks called{" "}
                    <strong>RSA</strong> and <strong>ECC</strong>. Future quantum computers will be
                    able to open them. Because health, financial, and government records must stay
                    secret for 10 to 30 years, data stolen during a breach today can be saved and
                    unlocked later. Security teams call this <strong>Steal Today, Unlock Later</strong>{" "}
                    (Harvest Now, Decrypt Later).
                  </p>
                  <div className="overflow-x-auto rounded-xl border border-[#DCE6F2] mb-5">
                    <table className="w-full border-collapse text-left text-[13.5px]">
                      <thead className="bg-[#071B35] text-white">
                        <tr>
                          <th className="p-3 font-semibold">December 2026 Report</th>
                          <th className="p-3 font-semibold">What the Report Said</th>
                          <th className="p-3 font-semibold">What Organizations Must Do</th>
                        </tr>
                      </thead>
                      <tbody>
                        {PQC_REPORT_ROWS.map(([rep, said, action]) => (
                          <tr key={rep} className="border-t border-[#DCE6F2] even:bg-[#F8FBFF]">
                            <td className="p-3 font-semibold text-[#071B35]">{rep}</td>
                            <td className="p-3">{said}</td>
                            <td className="p-3">{action}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 flex items-start gap-3">
                    <AlertTriangle size={18} className="text-amber-700 shrink-0 mt-0.5" />
                    <p className="text-[14px] text-[#3A2A0D] m-0">
                      <strong>The Hidden Upgrade Trap:</strong> You cannot simply &ldquo;flip a
                      switch&rdquo; to turn on new quantum-safe encryption. New quantum-safe keys
                      and signatures are much larger than older ones. Old code, gateways, and
                      databases often crash or silently drop connections if teams do not check their
                      software first.
                    </p>
                  </div>
                </section>

                {/* 03 How QuantZen Helps */}
                <section id="how-quantzen-helps" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 03 &middot; Practical Protection Without Disrupting Operations
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    How QuantZen Helps Mitigate Today&apos;s Threats &amp; Quantum Risks
                  </h2>
                  <DiagramFrame caption="Figure 1: QuantZen's three-step Verify, Route, and Prove workflow keeps sensitive source code and keys inside your perimeter.">
                    <svg viewBox="0 0 680 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="QuantZen simple three-step protection workflow">
                      <rect x="0" y="0" width="680" height="148" rx="8" fill="#FFFFFF" />
                      <rect x="14" y="16" width="198" height="116" rx="9" fill="#EDF7FD" stroke="#1262C5" strokeWidth="1.2" />
                      <text x="113" y="39" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#071B35">Step 1: Verify (Find Risks)</text>
                      <text x="113" y="59" textAnchor="middle" fontSize="8.2" fill="#243247">Scans code, apps, cloud, and</text>
                      <text x="113" y="72" textAnchor="middle" fontSize="8.2" fill="#243247">live network connections inside</text>
                      <text x="113" y="85" textAnchor="middle" fontSize="8.2" fill="#243247">your own private network.</text>
                      <text x="113" y="114" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#1262C5">Spots old locks &amp; leaked keys</text>
                      <line x1="212" y1="74" x2="233" y2="74" stroke="#1262C5" strokeWidth="1.8" />
                      <polygon points="233,70 241,74 233,78" fill="#1262C5" />
                      <rect x="241" y="16" width="198" height="116" rx="9" fill="#071B35" />
                      <text x="340" y="39" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#8DE4FA">Step 2: Route (Fix Safely)</text>
                      <text x="340" y="59" textAnchor="middle" fontSize="8.2" fill="#E2EEF9">Tests upgrades to new NIST</text>
                      <text x="340" y="72" textAnchor="middle" fontSize="8.2" fill="#E2EEF9">quantum-safe encryption inside</text>
                      <text x="340" y="85" textAnchor="middle" fontSize="8.2" fill="#E2EEF9">an isolated sandbox first.</text>
                      <text x="340" y="114" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#6BE2F7">Prevents system crashes</text>
                      <line x1="439" y1="74" x2="460" y2="74" stroke="#0E6942" strokeWidth="1.8" />
                      <polygon points="460,70 468,74 460,78" fill="#0E6942" />
                      <rect x="468" y="16" width="198" height="116" rx="9" fill="#F2FBF7" stroke="#0E6942" strokeWidth="1.2" />
                      <text x="567" y="39" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#0E6942">Step 3: Prove (Stay Ready)</text>
                      <text x="567" y="59" textAnchor="middle" fontSize="8.2" fill="#1E2D44">Runs safe 24/7 security checks</text>
                      <text x="567" y="72" textAnchor="middle" fontSize="8.2" fill="#1E2D44">on public endpoints and creates</text>
                      <text x="567" y="85" textAnchor="middle" fontSize="8.2" fill="#1E2D44">tamper-proof audit records.</text>
                      <text x="567" y="114" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#0E6942">Ready for RBI / CERT-In audits</text>
                    </svg>
                  </DiagramFrame>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-5">
                      <h3 className="font-disp text-[17px] font-bold text-[#071B35] mb-2">
                        1. Finds Weak Keys &amp; Hidden Locks
                      </h3>
                      <p className="text-[14px]">
                        Scans source code (6 languages), compiled vendor files, cloud settings (11
                        AWS services), and live Linux network traffic to build one clear inventory
                        (CBOM). Flags hardcoded secrets and weak random number generators (CWE-338).
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-5">
                      <h3 className="font-disp text-[17px] font-bold text-[#071B35] mb-2">
                        2. Stops Upgrade Crashes Before Cutover
                      </h3>
                      <p className="text-[14px]">
                        Checks whether fixed memory buffers inside your apps will overflow when
                        larger NIST quantum-safe keys arrive, and tests fixes inside a locked
                        sandbox (bubblewrap) with OpenSSL 3.5+ before engineer approval.
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-5">
                      <h3 className="font-disp text-[17px] font-bold text-[#071B35] mb-2">
                        3. Watches Public Endpoints 24/7
                      </h3>
                      <p className="text-[14px]">
                        QuantZen&apos;s safe automated Red Agent tests authorized public web and API
                        endpoints around the clock under strict guardrails, catching exposed
                        gateways or outdated encryption before attackers do.
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-5">
                      <h3 className="font-disp text-[17px] font-bold text-[#071B35] mb-2">
                        4. Creates Ready-Made Audit Proof
                      </h3>
                      <p className="text-[14px]">
                        Saves every scan, risk ranking (including Mosca and IBM Qiskit modeling),
                        and verified fix into a tamper-proof SHA-256 log mapped to 19 frameworks for
                        RBI 6-hour reporting, CERT-In, DPDP, and global audits.
                      </p>
                    </div>
                  </div>
                </section>

                {/* 04 Checklist & Glossary */}
                <section id="action-checklist" className="scroll-mt-24">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1262C5] mb-1">
                    Section 04 &middot; Simple Steps &amp; Plain-English Terms
                  </p>
                  <h2 className="font-disp text-[26px] sm:text-[30px] font-bold text-[#071B35] mb-4">
                    5 Practical Steps to Protect Your Organization
                  </h2>
                  <div className="space-y-3 mb-8">
                    {CHECKLIST_ITEMS.map(([title, desc]) => (
                      <div
                        key={title}
                        className="rounded-xl border border-[#DCE6F2] bg-[#F8FBFF] p-4 flex items-start gap-2.5"
                      >
                        <ShieldCheck size={17} className="text-[#1262C5] shrink-0 mt-0.5" />
                        <div className="text-[14px] leading-relaxed text-[#1E2D44]">
                          <strong className="text-[#071B35] block">{title}</strong>
                          <span>{desc}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <h3 className="font-disp text-[19px] font-bold text-[#071B35] mb-3">
                    Plain-English Glossary
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
                    {GLOSSARY_ITEMS.map(([term, defn]) => (
                      <div
                        key={term}
                        className="rounded-xl border border-[#DCE6F2] bg-white p-4 text-[14px]"
                      >
                        <strong className="text-[#071B35] block mb-1">{term}</strong>
                        <span className="text-[#354760]">{defn}</span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* 05 Sources */}
                <section id="sources" className="scroll-mt-24">
                  <h3 className="font-disp text-[19px] font-bold text-[#071B35] mb-3">
                    Public News &amp; Government Sources Reviewed (December 2026)
                  </h3>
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

                  <div className="mt-8 rounded-2xl border border-[#DCE6F2] bg-[#EAF4FC] p-5">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#1262C5] mb-3">
                      Continue Reading in the QuantZen Knowledge Series
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      <Link
                        to="/resources/whitepapers"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                      >
                        All Published Whitepapers <ArrowRight size={13} />
                      </Link>
                      <Link
                        to="/whitepapers/post-quantum-telecom-5g-core-open-ran-esim-security"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                      >
                        Whitepaper 014: Telecom, 5G &amp; eSIM PQC <ArrowRight size={13} />
                      </Link>
                      <Link
                        to="/products/cbom-pqc-scanner"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                      >
                        CBOM &amp; PQC Scanner <ArrowRight size={13} />
                      </Link>
                      <Link
                        to="/products/autonomous-red-agent"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071B35] hover:border-[#1262C5] no-underline"
                      >
                        Autonomous Red Agent <ArrowRight size={13} />
                      </Link>
                    </div>
                  </div>
                </section>

                <CtaBand
                  eyebrow="QuantZen™ Cyber & Quantum Readiness Briefing"
                  heading="Want to see where old encryption, weak keys, or exposed APIs sit in your stack?"
                  body="Download this 5-page awareness report or connect with our Bengaluru team at support@quantzenpqc.com for a plain-language readiness walkthrough."
                  ctaLabel="Request Architecture Briefing →"
                />
              </article>
            </div>
          </Wrap>
        </Section>
      </WhitepaperContentGate>
    </>
  );
}
