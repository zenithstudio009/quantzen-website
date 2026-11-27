import { useState, useEffect, useCallback } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { KeyRound, ArrowRight } from "lucide-react";
import { navLinks } from "../data/navLinks";
import { QuantZenMark } from "./QuantZenMark";

const SOCIAL_LINKS = {
  x: "https://x.com/quant_zen",
  linkedin: "https://www.linkedin.com/company/quantzen009/",
};

const SECURE_KEYS = [
  ...navLinks.map((link, idx) => ({
    ...link,
    keyChar: String(idx + 1),
  })),
  { path: "/press", label: "Press", keyChar: "8" },
  { path: "/contact", label: "Request Demo", keyChar: "9", isCta: true },
];

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" aria-hidden="true">
      <path
        fill="currentColor"
        d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"
      />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 382 382" className="w-3.5 h-3.5" aria-hidden="true">
      <path
        fill="currentColor"
        d="M347.445,0H34.555C15.471,0,0,15.471,0,34.555v312.889C0,366.529,15.471,382,34.555,382h312.889
	C366.529,382,382,366.529,382,347.444V34.555C382,15.471,366.529,0,347.445,0z M118.207,329.844c0,5.554-4.502,10.056-10.056,10.056
	H65.345c-5.554,0-10.056-4.502-10.056-10.056V150.403c0-5.554,4.502-10.056,10.056-10.056h42.806
	c5.554,0,10.056,4.502,10.056,10.056V329.844z M86.748,123.432c-22.459,0-40.666-18.207-40.666-40.666S64.289,42.1,86.748,42.1
	s40.666,18.207,40.666,40.666S109.208,123.432,86.748,123.432z M341.91,330.654c0,5.106-4.14,9.246-9.246,9.246H286.73
	c-5.106,0-9.246-4.14-9.246-9.246v-84.168c0-12.556,3.683-55.021-32.813-55.021c-28.309,0-34.051,29.066-35.204,42.11v97.079
	c0,5.106-4.139,9.246-9.246,9.246h-44.426c-5.106,0-9.246-4.14-9.246-9.246V149.593c0-5.106,4.14-9.246,9.246-9.246h44.426
	c5.106,0,9.246,4.14,9.246,9.246v15.655c10.497-15.753,26.097-27.912,59.312-27.912c73.552,0,73.131,68.716,73.131,106.472
	L341.91,330.654L341.91,330.654z"
      />
    </svg>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pressedKey, setPressedKey] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  const triggerKeyNav = useCallback(
    (item) => {
      setPressedKey(item.keyChar);
      navigate(item.path);
      closeMobile();
      window.setTimeout(() => {
        setPressedKey((cur) => (cur === item.keyChar ? null : cur));
      }, 180);
    },
    [navigate, closeMobile]
  );

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      const tag = document.activeElement?.tagName;
      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        document.activeElement?.isContentEditable
      ) {
        return;
      }
      const match = SECURE_KEYS.find((k) => k.keyChar === e.key);
      if (match) {
        e.preventDefault();
        triggerKeyNav(match);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [triggerKeyNav]);

  const isRouteActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  const navItems = SECURE_KEYS.filter((k) => !k.isCta);
  const ctaItem = SECURE_KEYS.find((k) => k.isCta);

  return (
    <>
      {/* Mobile Top Header (< 1024px) */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 h-[60px] bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 no-underline" onClick={closeMobile}>
          <img src="/Logo.png" alt="QuantZen logo" className="w-8 h-8 object-contain rounded-lg" />
          <div className="flex flex-col leading-none">
            <span className="text-[16px] font-bold tracking-tight text-slate-900">
              <QuantZenMark tmClassName="text-indigo-600" />
            </span>
            <span className="text-[9px] font-semibold tracking-[0.08em] uppercase text-slate-500">
              by QuantNexus
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            to="/contact"
            onClick={closeMobile}
            className="px-3.5 py-1.5 rounded-full bg-indigo-600 text-white text-xs font-semibold no-underline"
          >
            Request Demo
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 text-xs font-medium"
          >
            <KeyRound size={13} className="text-indigo-600" />
            <span>{mobileOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </header>

      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-slate-900/25 backdrop-blur-[2px]"
          onClick={closeMobile}
          aria-hidden="true"
        />
      )}

      {/* Clean Left-Side Enterprise Sidebar with Single-Key Shortcuts */}
      <aside
        aria-label="Primary Navigation"
        className={`fixed top-0 left-0 bottom-0 z-50 w-[232px] bg-white border-r border-slate-200/85 flex flex-col justify-between px-4 py-5 transition-transform duration-200 ease-out ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex flex-col min-h-0">
          {/* Brand Header */}
          <Link
            to="/"
            onClick={closeMobile}
            className="flex items-center gap-3 px-1.5 pb-5 no-underline"
          >
            <img
              src="/Logo.png"
              alt="QuantZen logo"
              className="w-8 h-8 object-contain rounded-lg shrink-0"
            />
            <div className="flex flex-col leading-tight">
              <span className="text-[17px] font-bold tracking-tight text-slate-900">
                <QuantZenMark tmClassName="text-indigo-600" />
              </span>
              <span className="text-[10px] font-medium tracking-[0.06em] uppercase text-slate-400">
                by QuantNexus
              </span>
            </div>
          </Link>

          {/* Subtle Secure Key Indicator */}
          <div className="mb-4 mx-1 px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200/75 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-600">
              <KeyRound size={12} className="text-indigo-600" />
              Quick Key Nav
            </span>
            <span className="font-mono text-[10px] text-slate-400">
              1-9
            </span>
          </div>

          {/* Clean Navigation Links */}
          <nav className="flex flex-col gap-0.5 overflow-y-auto pr-0.5" aria-label="Main navigation">
            {navItems.map((item) => {
              const active = isRouteActive(item.path);
              const pressed = pressedKey === item.keyChar;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => triggerKeyNav(item)}
                  className={`group relative flex items-center justify-between px-3 py-2 rounded-lg text-[13.5px] no-underline transition-all duration-150 ${
                    active
                      ? "bg-indigo-50/90 text-indigo-700 font-semibold"
                      : "text-slate-600 font-medium hover:bg-slate-50 hover:text-slate-900"
                  } ${pressed ? "scale-[0.98]" : ""}`}
                >
                  {active && (
                    <span
                      className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-full bg-indigo-600"
                      aria-hidden="true"
                    />
                  )}
                  <span className="truncate">{item.label}</span>
                  <kbd
                    className={`inline-flex items-center justify-center w-5 h-5 rounded-[5px] font-mono text-[10.5px] transition-colors ${
                      active
                        ? "bg-white text-indigo-600 border border-indigo-200 font-semibold shadow-[0_1px_0_rgba(99,102,241,0.18)]"
                        : "bg-slate-50 text-slate-400 border border-slate-200/90 group-hover:bg-white group-hover:text-slate-600 shadow-[0_1px_0_#e2e8f0]"
                    }`}
                  >
                    {item.keyChar}
                  </kbd>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Bottom CTA & Social Links */}
        <div className="pt-4 border-t border-slate-100 flex flex-col gap-3.5">
          {ctaItem && (
            <Link
              to={ctaItem.path}
              onClick={() => triggerKeyNav(ctaItem)}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-[13px] font-semibold no-underline shadow-[0_4px_14px_rgba(79,70,229,0.25)] transition-all ${
                pressedKey === ctaItem.keyChar ? "scale-[0.98]" : ""
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                {ctaItem.label}
                <ArrowRight size={13} />
              </span>
              <kbd className="inline-flex items-center justify-center w-5 h-5 rounded-[5px] bg-white/15 border border-white/25 font-mono text-[10.5px] text-white">
                {ctaItem.keyChar}
              </kbd>
            </Link>
          )}

          <div className="flex items-center justify-between px-1">
            <span className="font-mono text-[10px] text-slate-400">
              ISO 9001:2015
            </span>
            <div className="flex items-center gap-1.5">
              <a
                href={SOCIAL_LINKS.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow QuantZen on X"
                className="w-7 h-7 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:border-indigo-300 transition-colors"
              >
                <XIcon />
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow QuantZen on LinkedIn"
                className="w-7 h-7 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:border-indigo-300 transition-colors"
              >
                <LinkedInIcon />
              </a>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
