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
  Cpu,
  BookOpen,
  Wrench,
  FileCheck2,
  Building2,
  Newspaper,
  Mail,
  Activity,
  Sparkles,
  Cloud,
  LayoutDashboard,
  MessageSquareCode,
  Link2,
} from "lucide-react";
import { QuantZenMark } from "./QuantZenMark";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "../i18n/LanguageContext";
import { PRODUCTS_LIST } from "../data/productsData";
import { USE_CASE_SOLUTIONS, INDUSTRY_SOLUTIONS } from "../data/solutionCatalogData";

const PRODUCT_ICON_BY_SLUG = {
  "cbom-pqc-scanner": SearchCode,
  "crypto-agility-key-provenance": RefreshCw,
  "pqc-migration-verification": Lock,
  "live-wire-ebpf-probe": Activity,
  "qiskit-simulation-attack-lab": Sparkles,
  "cloud-cryptographic-discovery": Cloud,
  "hardware-hsm-server-security": Cpu,
  "regulatory-compliance-audit-vault": Link2,
  "autonomous-red-agent": Bot,
  "green-agent-auto-fix": Wrench,
  "unified-ciso-control-plane": LayoutDashboard,
  "quantzen-ai-copilot": MessageSquareCode,
};

function toMenuItem(prod) {
  return {
    to: prod.path,
    title: prod.name,
    desc: prod.shortDesc,
    icon: PRODUCT_ICON_BY_SLUG[prod.slug] || ShieldCheck,
  };
}

function buildMenuGroups(nav) {
  const it = nav.items;
  const verifyProducts = PRODUCTS_LIST.filter((p) => p.menuGroup === "verify").map(toMenuItem);
  const routeProducts = PRODUCTS_LIST.filter((p) => p.menuGroup === "route").map(toMenuItem);
  const proveProducts = PRODUCTS_LIST.filter((p) => p.menuGroup === "prove").map(toMenuItem);

  return [
    {
      id: "platform",
      label: nav.platform,
      matchPrefixes: ["/product", "/products/", "/platform/", "/security", "/deployment"],
      columns: [
        {
          heading: "Verify · Discovery & Cloud",
          items: verifyProducts,
        },
        {
          heading: "Route · Migration & Hardware",
          items: routeProducts,
        },
        {
          heading: "Prove · Agents & Control",
          items: proveProducts,
        },
      ],
      footerLinks: [
        { to: "/product", label: "All QuantZen Products Overview" },
        { to: "/security", label: it.securityTitle },
        { to: "/deployment", label: it.deploymentTitle },
      ],
    },
    {
      id: "solutions",
      label: nav.solutions,
      simpleTextList: true,
      matchPrefixes: ["/use-cases", "/solutions/", "/regulations/"],
      columns: [
        {
          heading: "By Use Case",
          items: USE_CASE_SOLUTIONS.map((s) => ({ to: s.path, title: s.name })),
        },
        {
          heading: "By Industry",
          items: INDUSTRY_SOLUTIONS.map((s) => ({ to: s.path, title: s.name })),
        },
      ],
      footerLabel: "Overview & Regional Regulatory Guides",
      footerLinks: [
        { to: "/use-cases", label: it.useCasesTitle },
        { to: "/regulations/india-rbi-dpdp", label: it.indiaTitle },
        { to: "/regulations/us-nist-cnsa", label: it.usTitle },
        { to: "/regulations/eu-uk-cra-ncsc", label: it.euTitle },
      ],
    },
    {
      id: "resources",
      label: nav.resources,
      matchPrefixes: ["/knowledge", "/tools", "/resources/"],
      columns: [
        {
          heading: nav.colTools,
          items: [
            { to: "/tools", title: it.toolsTitle, desc: it.toolsDesc, icon: Wrench },
            { to: "/tools/quantum-readiness-assessment", title: it.readinessTitle, desc: it.readinessDesc, icon: FileCheck2 },
            { to: "/tools/cbom-explorer", title: it.explorerTitle, desc: it.explorerDesc, icon: SearchCode },
            { to: "/tools/pqc-algorithm-comparator", title: it.comparatorTitle, desc: it.comparatorDesc, icon: RefreshCw },
          ],
        },
        {
          heading: nav.colKnowledge,
          items: [
            {
              to: "/resources/whitepapers",
              title: it.whitepaperTitle || "Published Whitepapers",
              desc: it.whitepaperDesc || "Open-access 15-page guides on PQC, IoT CBOM & compliance",
              icon: BookOpen,
            },
            { to: "/knowledge", title: it.knowledgeTitle, desc: it.knowledgeDesc, icon: BookOpen },
            { to: "/tools/nist-pqc-reference", title: it.nistTitle, desc: it.nistDesc, icon: BookOpen },
          ],
        },
      ],
    },
    {
      id: "company",
      label: nav.company,
      matchPrefixes: ["/about", "/press", "/contact"],
      columns: [
        {
          heading: nav.colCompany,
          items: [
            { to: "/about", title: it.aboutTitle, desc: it.aboutDesc, icon: Building2 },
            { to: "/press", title: it.pressTitle, desc: it.pressDesc, icon: Newspaper },
            { to: "/contact", title: it.contactTitle, desc: it.contactDesc, icon: Mail },
          ],
        },
      ],
    },
  ];
}

export default function Header() {
  const { tr } = useLanguage();
  const nav = tr.nav;
  const menuGroups = buildMenuGroups(nav);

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

  const activeGroupData = menuGroups.find((g) => g.id === openMenu);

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
      <div className="mx-auto max-w-[1260px] px-3.5 sm:px-5 lg:px-4 xl:px-10 h-[68px] sm:h-[72px] flex items-center justify-between gap-2 xl:gap-3">
        {/* Left: Brand Wordmark */}
        <Link to="/" className="flex items-center gap-2 xl:gap-2.5 no-underline shrink-0 min-w-0">
          <img
            src="/Logo.png"
            alt="QuantZen logo"
            className="w-7 h-7 sm:w-8 sm:h-8 object-contain rounded-lg shrink-0"
          />
          <div className="flex flex-col leading-none">
            <span className="font-disp text-[15.5px] xl:text-[18px] font-bold tracking-tight text-slate-950 whitespace-nowrap">
              <QuantZenMark tmClassName="text-indigo-600" />
            </span>
            <span className="text-[7.5px] xl:text-[9px] font-semibold tracking-[0.07em] uppercase text-slate-400 mt-0.5 whitespace-nowrap">
              by QuantNexus
            </span>
          </div>
        </Link>

        {/* Center: Clean Horizontal Navigation */}
        <nav className="hidden lg:flex items-center gap-0 xl:gap-0.5" aria-label="Main navigation">
          {menuGroups.slice(0, 3).map((group) => {
            const isOpen = openMenu === group.id;
            const active = isGroupActive(group);
            return (
              <button
                key={group.id}
                type="button"
                onMouseEnter={() => handleMouseEnter(group.id)}
                onClick={() => handleGroupClick(group.id)}
                aria-expanded={isOpen}
                className={`inline-flex items-center gap-0.5 xl:gap-1 whitespace-nowrap px-1.5 xl:px-3 py-2 rounded-full text-[12px] xl:text-[13.5px] font-medium transition-colors cursor-pointer bg-transparent border-0 ${
                  isOpen || active
                    ? "text-indigo-600 bg-indigo-50/70"
                    : "text-slate-700 hover:text-slate-950 hover:bg-slate-50"
                }`}
              >
                <span>{group.label}</span>
                <ChevronDown
                  size={12}
                  className={`transition-transform duration-150 ${isOpen ? "rotate-180 text-indigo-600" : "text-slate-400"}`}
                />
              </button>
            );
          })}

          <NavLink
            to="/whynow"
            onMouseEnter={() => setOpenMenu(null)}
            className={({ isActive }) =>
              `inline-flex items-center whitespace-nowrap px-1.5 xl:px-3 py-2 rounded-full text-[12px] xl:text-[13.5px] font-medium no-underline transition-colors ${
                isActive
                  ? "text-indigo-600 bg-indigo-50/70"
                  : "text-slate-700 hover:text-slate-950 hover:bg-slate-50"
              }`
            }
          >
            {nav.whyNow}
          </NavLink>

          {menuGroups.slice(3).map((group) => {
            const isOpen = openMenu === group.id;
            const active = isGroupActive(group);
            return (
              <button
                key={group.id}
                type="button"
                onMouseEnter={() => handleMouseEnter(group.id)}
                onClick={() => handleGroupClick(group.id)}
                aria-expanded={isOpen}
                className={`inline-flex items-center gap-0.5 xl:gap-1 whitespace-nowrap px-1.5 xl:px-3 py-2 rounded-full text-[12px] xl:text-[13.5px] font-medium transition-colors cursor-pointer bg-transparent border-0 ${
                  isOpen || active
                    ? "text-indigo-600 bg-indigo-50/70"
                    : "text-slate-700 hover:text-slate-950 hover:bg-slate-50"
                }`}
              >
                <span>{group.label}</span>
                <ChevronDown
                  size={12}
                  className={`transition-transform duration-150 ${isOpen ? "rotate-180 text-indigo-600" : "text-slate-400"}`}
                />
              </button>
            );
          })}
        </nav>

        {/* Right: Language Switcher + Readiness Pill CTA + Request Demo Pill CTA */}
        <div className="hidden lg:flex items-center gap-1.5 xl:gap-2.5 shrink-0">
          <LanguageSwitcher direction="down" align="right" compact={true} />
          <Link
            to="/tools/quantum-readiness-assessment"
            className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-indigo-600 hover:bg-indigo-700 px-2.5 xl:px-4.5 py-2 xl:py-2.5 text-[11.5px] xl:text-[13px] font-semibold text-white no-underline shadow-[0_4px_14px_rgba(79,70,229,0.28)] transition-all hover:-translate-y-0.5"
          >
            <span>{nav.readinessCheck}</span>
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1 xl:gap-1.5 whitespace-nowrap rounded-full bg-indigo-600 hover:bg-indigo-700 px-2.5 xl:px-4.5 py-2 xl:py-2.5 text-[11.5px] xl:text-[13px] font-semibold text-white no-underline shadow-[0_4px_14px_rgba(79,70,229,0.28)] transition-all hover:-translate-y-0.5"
          >
            <span>{nav.requestDemo}</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-1.5 sm:gap-2 shrink-0">
          <LanguageSwitcher direction="down" align="right" compact={true} />
          <Link
            to="/tools/quantum-readiness-assessment"
            className="hidden md:inline-flex items-center justify-center whitespace-nowrap rounded-full bg-indigo-600 px-3.5 min-h-[38px] text-xs font-semibold text-white no-underline"
          >
            {nav.readinessCheck}
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-indigo-600 hover:bg-indigo-700 px-3 sm:px-3.5 min-h-[38px] text-[12px] font-semibold text-white no-underline"
          >
            {nav.requestDemoShort}
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-slate-200 bg-white text-slate-700 hover:border-indigo-300 cursor-pointer shrink-0"
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* Desktop Mega-Menu Dropdown Panel */}
      {activeGroupData && (
        <div
          onMouseEnter={() => handleMouseEnter(activeGroupData.id)}
          className="hidden lg:block absolute left-0 right-0 top-[72px] bg-white border-b border-slate-200 shadow-[0_20px_50px_rgba(15,23,42,0.10)] max-h-[calc(100dvh-84px)] overflow-y-auto"
        >
          <div className="mx-auto max-w-[1220px] px-6 xl:px-8 py-6">
            {activeGroupData.simpleTextList ? (
              <div className="max-w-[680px] mx-auto grid grid-cols-2 gap-12 py-2">
                {activeGroupData.columns.map((col) => (
                  <div key={col.heading}>
                    <p className="text-[15px] font-semibold text-slate-900 mb-3.5 m-0">
                      {col.heading}
                    </p>
                    <div className="flex flex-col gap-2.5">
                      {col.items.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          className="text-[15px] font-normal text-slate-600 hover:text-indigo-700 no-underline transition-colors leading-snug"
                        >
                          {item.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div
                className={`grid gap-6 ${
                  activeGroupData.columns.length === 1
                    ? "grid-cols-1 max-w-[460px] mx-auto"
                    : activeGroupData.columns.length === 3
                    ? "grid-cols-3"
                    : "grid-cols-2"
                }`}
              >
                {activeGroupData.columns.map((col) => (
                  <div key={col.heading}>
                    <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-slate-400 mb-2.5 px-2.5">
                      {col.heading}
                    </p>
                    <div className="grid grid-cols-1 gap-0.5">
                      {col.items.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.to}
                            to={item.to}
                            className="group flex items-start gap-2.5 rounded-xl p-2 no-underline hover:bg-slate-50 transition-colors"
                          >
                            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                              <Icon size={15} />
                            </span>
                            <div className="min-w-0">
                              <p className="text-[13px] font-semibold text-slate-900 group-hover:text-indigo-700 m-0 leading-snug">
                                {item.title}
                              </p>
                              <p className="text-[11.5px] text-slate-500 m-0 mt-0.5 leading-snug">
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
            )}

            {activeGroupData.footerLinks && (
              <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 px-2.5">
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                  {activeGroupData.footerLabel || "Architecture & Deployment"}
                </span>
                <div className="flex flex-wrap items-center gap-4">
                  {activeGroupData.footerLinks.map((lnk) => (
                    <Link
                      key={lnk.to}
                      to={lnk.to}
                      className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-indigo-700 no-underline hover:underline"
                    >
                      <span>{lnk.label}</span>
                      <ArrowRight size={12} />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white max-h-[calc(100dvh-68px)] sm:max-h-[calc(100dvh-72px)] overscroll-contain overflow-y-auto px-4 sm:px-5 pt-3 pb-[max(1.75rem,env(safe-area-inset-bottom))] shadow-lg">
          <div className="flex flex-col gap-0.5">
            {menuGroups.map((group) => {
              const expanded = mobileGroup === group.id;
              return (
                <div key={group.id} className="border-b border-slate-100 py-0.5">
                  <button
                    type="button"
                    onClick={() => setMobileGroup((cur) => (cur === group.id ? null : group.id))}
                    className="w-full min-h-[46px] flex items-center justify-between py-2.5 px-1 text-[15px] font-semibold text-slate-900 bg-transparent border-0 text-left cursor-pointer"
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      size={17}
                      className={`text-slate-400 transition-transform ${expanded ? "rotate-180 text-indigo-600" : ""}`}
                    />
                  </button>
                  {expanded && (
                    <div className="pb-2 pl-2 flex flex-col gap-0.5">
                      {group.simpleTextList ? (
                        group.columns.map((col) => (
                          <div key={col.heading} className="mt-1.5 first:mt-0.5">
                            <p className="px-3 py-1 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-slate-400 m-0">
                              {col.heading}
                            </p>
                            {col.items.map((item) => (
                              <Link
                                key={item.to}
                                to={item.to}
                                className="flex items-center min-h-[44px] rounded-lg px-3 py-2 text-[14px] font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 no-underline"
                              >
                                {item.title}
                              </Link>
                            ))}
                          </div>
                        ))
                      ) : (
                        group.columns
                          .flatMap((c) => c.items)
                          .map((item) => (
                            <Link
                              key={item.to}
                              to={item.to}
                              className="flex items-center min-h-[44px] rounded-lg px-3 py-2 text-[14px] font-medium text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 no-underline"
                            >
                              {item.title}
                            </Link>
                          ))
                      )}
                      {group.footerLinks?.map((lnk) => (
                        <Link
                          key={lnk.to}
                          to={lnk.to}
                          className="flex items-center min-h-[44px] rounded-lg px-3 py-2 text-[13.5px] font-semibold text-indigo-700 hover:bg-indigo-50 no-underline"
                        >
                          {lnk.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <Link
              to="/whynow"
              className="flex items-center min-h-[46px] py-2.5 px-1 text-[15px] font-semibold text-slate-900 border-b border-slate-100 no-underline"
            >
              {nav.whyNow}
            </Link>

            <Link
              to="/tools/quantum-readiness-assessment"
              className="flex items-center min-h-[46px] py-2.5 px-1 text-[15px] font-semibold text-indigo-700 border-b border-slate-100 no-underline"
            >
              {nav.readinessCheck}
            </Link>

            <Link
              to="/contact"
              className="mt-4 min-h-[48px] flex items-center justify-center gap-2 rounded-full bg-indigo-600 py-3 px-5 text-[15px] font-semibold text-white no-underline shadow-sm"
            >
              <span>{nav.requestDemo}</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
