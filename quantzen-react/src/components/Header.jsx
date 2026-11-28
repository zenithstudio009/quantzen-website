import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  SearchCode,
  RefreshCw,
  Bot,
  Lock,
  Server,
  Landmark,
  Cpu,
  BookOpen,
  Wrench,
  FileCheck2,
  Building2,
  Newspaper,
  Mail,
} from "lucide-react";
import { QuantZenMark } from "./QuantZenMark";

const MENU_GROUPS = [
  {
    id: "platform",
    label: "Platform",
    matchPrefixes: ["/product", "/platform/", "/security", "/deployment"],
    columns: [
      {
        heading: "Verify · Route · Prove",
        items: [
          {
            to: "/product",
            title: "QuantZen Platform",
            desc: "Unified CBOM, crypto-agility & PQC architecture",
            icon: ShieldCheck,
          },
          {
            to: "/platform/cbom-cryptographic-discovery",
            title: "CBOM & Discovery",
            desc: "6-language AST, binaries, AWS & eBPF probing",
            icon: SearchCode,
          },
          {
            to: "/platform/crypto-agility",
            title: "Crypto-Agility",
            desc: "Fixed-buffer scoring & secret custody provenance",
            icon: RefreshCw,
          },
          {
            to: "/platform/pqc-migration",
            title: "PQC Migration",
            desc: "Sandboxed ML-KEM, ML-DSA & SLH-DSA upgrades",
            icon: Lock,
          },
        ],
      },
      {
        heading: "Assurance & Perimeter",
        items: [
          {
            to: "/platform/agentic-ai-security",
            title: "Autonomous AI Red Agent",
            desc: "24/7 SSRF-safe validation & SHA-256 audit chain",
            icon: Bot,
          },
          {
            to: "/security",
            title: "Security Model",
            desc: "Zero-exfiltration architecture & risk validation",
            icon: ShieldCheck,
          },
          {
            to: "/deployment",
            title: "Deployment",
            desc: "Air-gapped, on-premises & private cloud setups",
            icon: Server,
          },
        ],
      },
    ],
  },
  {
    id: "solutions",
    label: "Solutions",
    matchPrefixes: ["/use-cases", "/solutions/", "/regulations/"],
    columns: [
      {
        heading: "Industries",
        items: [
          {
            to: "/use-cases",
            title: "All Industry Use Cases",
            desc: "Cross-sector quantum & AI security workflows",
            icon: Cpu,
          },
          {
            to: "/solutions/banking-fintech",
            title: "Banking & Fintech",
            desc: "Core banking, payments, HSMs & mobile SDKs",
            icon: Landmark,
          },
          {
            to: "/solutions/embedded-iot-telecom",
            title: "Embedded, IoT & Telecom",
            desc: "Firmware binaries, RTOS & critical networks",
            icon: Cpu,
          },
        ],
      },
      {
        heading: "Regulatory Mandates",
        items: [
          {
            to: "/regulations/india-rbi-dpdp",
            title: "India · RBI Q-SAFE & DPDP",
            desc: "DPDP Rules 2025, RBI & CERT-In readiness",
            icon: FileCheck2,
          },
          {
            to: "/regulations/us-nist-cnsa",
            title: "US · NIST PQC & CNSA 2.0",
            desc: "FIPS 203/204/205 & Jan 2027 transition gates",
            icon: FileCheck2,
          },
          {
            to: "/regulations/eu-uk-cra-ncsc",
            title: "EU & UK · CRA & NCSC",
            desc: "EU Cyber Resilience Act & NCSC timelines",
            icon: FileCheck2,
          },
        ],
      },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    matchPrefixes: ["/knowledge", "/tools", "/resources/"],
    columns: [
      {
        heading: "Interactive Tools",
        items: [
          {
            to: "/tools",
            title: "PQC Security Toolkit",
            desc: "All interactive assessment & mapping tools",
            icon: Wrench,
          },
          {
            to: "/tools/quantum-readiness-assessment",
            title: "Readiness Assessment",
            desc: "Evaluate migration scope & transition urgency",
            icon: FileCheck2,
          },
          {
            to: "/tools/cbom-explorer",
            title: "CBOM Explorer",
            desc: "Inspect sample CycloneDX cryptographic trees",
            icon: SearchCode,
          },
          {
            to: "/tools/pqc-algorithm-comparator",
            title: "PQC Algorithm Comparator",
            desc: "Compare ML-KEM, ML-DSA & SLH-DSA profiles",
            icon: RefreshCw,
          },
        ],
      },
      {
        heading: "Whitepapers & Knowledge",
        items: [
          {
            to: "/resources/whitepapers/understanding-post-quantum-cryptography",
            title: "Whitepapers · The Quantum Era",
            desc: "15-page non-technical guide to PQC, AI & digital trust",
            icon: BookOpen,
          },
          {
            to: "/knowledge",
            title: "PQC Knowledge Hub",
            desc: "Deep-dive research across 8 security clusters",
            icon: BookOpen,
          },
          {
            to: "/tools/nist-pqc-reference",
            title: "NIST Standards Reference",
            desc: "Quick reference for FIPS 203, 204 & 205",
            icon: BookOpen,
          },
        ],
      },
    ],
  },
  {
    id: "company",
    label: "Company",
    matchPrefixes: ["/about", "/press", "/contact"],
    columns: [
      {
        heading: "QuantNexus",
        items: [
          {
            to: "/about",
            title: "About QuantNexus",
            desc: "Leadership, mission & deep-tech engineering lab",
            icon: Building2,
          },
          {
            to: "/press",
            title: "Press & Credentials",
            desc: "ISO 9001:2015, ISO/IEC 27001:2022, DPIIT & Patent",
            icon: Newspaper,
          },
          {
            to: "/contact",
            title: "Contact Us",
            desc: "Schedule a demo or technical architecture review",
            icon: Mail,
          },
        ],
      },
    ],
  },
];

export default function Header() {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const closeTimerRef = useRef(null);
  const openedAtRef = useRef(0);
  const headerRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const handleMouseEnter = (id) => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (openMenu !== id) {
      openedAtRef.current = Date.now();
    }
    setOpenMenu(id);
  };

  const handleGroupClick = (id) => {
    // Prevent immediate close when mouseenter just opened the menu right before click
    if (openMenu === id && Date.now() - openedAtRef.current < 400) {
      return;
    }
    setOpenMenu((cur) => (cur === id ? null : id));
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 120);
  };

  const isGroupActive = (group) =>
    group.matchPrefixes.some((prefix) => location.pathname.startsWith(prefix));

  const activeGroupData = MENU_GROUPS.find((g) => g.id === openMenu);

  return (
    <header
      ref={headerRef}
      onMouseLeave={handleMouseLeave}
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.06)]"
          : "bg-white/95 backdrop-blur-md border-b border-slate-100"
      }`}
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 xl:px-10 h-[72px] flex items-center justify-between gap-3 xl:gap-6">
        {/* Left: Brand Wordmark */}
        <Link to="/" className="flex items-center gap-2.5 no-underline shrink-0">
          <img
            src="/Logo.png"
            alt="QuantZen logo"
            className="w-8 h-8 object-contain rounded-lg"
          />
          <div className="flex flex-col leading-none">
            <span className="font-disp text-[18px] font-bold tracking-tight text-slate-950">
              <QuantZenMark tmClassName="text-indigo-600" />
            </span>
            <span className="text-[9px] font-semibold tracking-[0.08em] uppercase text-slate-400 mt-0.5">
              by QuantNexus
            </span>
          </div>
        </Link>

        {/* Center: Clean Horizontal Wiz-Style Navigation */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1" aria-label="Main navigation">
          {MENU_GROUPS.slice(0, 3).map((group) => {
            const isOpen = openMenu === group.id;
            const active = isGroupActive(group);
            return (
              <button
                key={group.id}
                type="button"
                onMouseEnter={() => handleMouseEnter(group.id)}
                onClick={() => handleGroupClick(group.id)}
                aria-expanded={isOpen}
                className={`inline-flex items-center gap-1 whitespace-nowrap px-2.5 xl:px-3.5 py-2 rounded-full text-[13.5px] xl:text-[14px] font-medium transition-colors cursor-pointer bg-transparent border-0 ${
                  isOpen || active
                    ? "text-indigo-600 bg-indigo-50/70"
                    : "text-slate-700 hover:text-slate-950 hover:bg-slate-50"
                }`}
              >
                <span>{group.label}</span>
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-150 ${isOpen ? "rotate-180 text-indigo-600" : "text-slate-400"}`}
                />
              </button>
            );
          })}

          <NavLink
            to="/whynow"
            onMouseEnter={() => setOpenMenu(null)}
            className={({ isActive }) =>
              `inline-flex items-center whitespace-nowrap px-2.5 xl:px-3.5 py-2 rounded-full text-[13.5px] xl:text-[14px] font-medium no-underline transition-colors ${
                isActive
                  ? "text-indigo-600 bg-indigo-50/70"
                  : "text-slate-700 hover:text-slate-950 hover:bg-slate-50"
              }`
            }
          >
            Why Now
          </NavLink>

          {MENU_GROUPS.slice(3).map((group) => {
            const isOpen = openMenu === group.id;
            const active = isGroupActive(group);
            return (
              <button
                key={group.id}
                type="button"
                onMouseEnter={() => handleMouseEnter(group.id)}
                onClick={() => handleGroupClick(group.id)}
                aria-expanded={isOpen}
                className={`inline-flex items-center gap-1 whitespace-nowrap px-2.5 xl:px-3.5 py-2 rounded-full text-[13.5px] xl:text-[14px] font-medium transition-colors cursor-pointer bg-transparent border-0 ${
                  isOpen || active
                    ? "text-indigo-600 bg-indigo-50/70"
                    : "text-slate-700 hover:text-slate-950 hover:bg-slate-50"
                }`}
              >
                <span>{group.label}</span>
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-150 ${isOpen ? "rotate-180 text-indigo-600" : "text-slate-400"}`}
                />
              </button>
            );
          })}
        </nav>

        {/* Right: Utility Link + Wiz-Style Primary Conversion CTA */}
        <div className="hidden lg:flex items-center gap-3 xl:gap-4 shrink-0">
          <Link
            to="/tools/quantum-readiness-assessment"
            className="hidden xl:inline-block whitespace-nowrap text-[13.5px] font-medium text-slate-700 hover:text-indigo-600 no-underline transition-colors"
          >
            Readiness Check
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-indigo-600 hover:bg-indigo-700 px-4 xl:px-5 py-2.5 text-[13.5px] font-semibold text-white no-underline shadow-[0_4px_14px_rgba(79,70,229,0.28)] transition-all hover:-translate-y-0.5"
          >
            <span>Request a Demo</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-2.5">
          <Link
            to="/contact"
            className="inline-flex items-center rounded-full bg-indigo-600 px-4 py-1.5 text-xs font-semibold text-white no-underline"
          >
            Request Demo
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-slate-200 bg-white text-slate-700 hover:border-indigo-300"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Desktop Mega-Menu Dropdown Panel */}
      {activeGroupData && (
        <div
          onMouseEnter={() => handleMouseEnter(activeGroupData.id)}
          className="hidden lg:block absolute left-0 right-0 top-[72px] bg-white border-b border-slate-200 shadow-[0_20px_50px_rgba(15,23,42,0.10)]"
        >
          <div className="mx-auto max-w-[1160px] px-8 py-7">
            <div
              className={`grid gap-8 ${
                activeGroupData.columns.length === 1
                  ? "grid-cols-1 max-w-[460px] mx-auto"
                  : "grid-cols-2"
              }`}
            >
              {activeGroupData.columns.map((col) => (
                <div key={col.heading}>
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-slate-400 mb-3 px-2.5">
                    {col.heading}
                  </p>
                  <div className="grid grid-cols-1 gap-1">
                    {col.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          className="group flex items-start gap-3 rounded-xl p-2.5 no-underline hover:bg-slate-50 transition-colors"
                        >
                          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                            <Icon size={16} />
                          </span>
                          <div className="min-w-0">
                            <p className="text-[13.5px] font-semibold text-slate-900 group-hover:text-indigo-700 m-0 leading-snug">
                              {item.title}
                            </p>
                            <p className="text-[12px] text-slate-500 m-0 mt-0.5 leading-snug">
                              {item.desc}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white max-h-[calc(100vh-72px)] overflow-y-auto px-5 py-4 shadow-lg">
          <div className="flex flex-col gap-1">
            {MENU_GROUPS.map((group) => {
              const expanded = mobileGroup === group.id;
              return (
                <div key={group.id} className="border-b border-slate-100 py-1">
                  <button
                    type="button"
                    onClick={() => setMobileGroup((cur) => (cur === group.id ? null : group.id))}
                    className="w-full flex items-center justify-between py-2.5 px-1 text-[14.5px] font-semibold text-slate-900 bg-transparent border-0 text-left"
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      size={16}
                      className={`text-slate-400 transition-transform ${expanded ? "rotate-180 text-indigo-600" : ""}`}
                    />
                  </button>
                  {expanded && (
                    <div className="pb-2 pl-2 flex flex-col gap-1">
                      {group.columns
                        .flatMap((c) => c.items)
                        .map((item) => (
                          <Link
                            key={item.to}
                            to={item.to}
                            className="block rounded-lg px-3 py-2 text-[13.5px] font-medium text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 no-underline"
                          >
                            {item.title}
                          </Link>
                        ))}
                    </div>
                  )}
                </div>
              );
            })}

            <Link
              to="/whynow"
              className="py-3 px-1 text-[14.5px] font-semibold text-slate-900 border-b border-slate-100 no-underline"
            >
              Why Now
            </Link>

            <Link
              to="/tools/quantum-readiness-assessment"
              className="py-3 px-1 text-[14.5px] font-semibold text-indigo-700 border-b border-slate-100 no-underline"
            >
              Readiness Check
            </Link>

            <Link
              to="/contact"
              className="mt-4 flex items-center justify-center gap-2 rounded-full bg-indigo-600 py-3 px-5 text-[14px] font-semibold text-white no-underline shadow-sm"
            >
              <span>Request a Demo</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
