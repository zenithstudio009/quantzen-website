import { useState, useEffect, useCallback } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { navLinks } from "../data/navLinks";
import { QuantZenMark } from "./QuantZenMark";

const SOCIAL_LINKS = {
  x: "https://x.com/quant_zen",
  linkedin: "https://www.linkedin.com/company/quantzen009/",
};

// Alternating tooth offsets give the left sidebar a machined key-bitting silhouette
const TOOTH_OFFSETS = ["mr-0", "mr-3", "mr-1", "mr-4", "mr-0", "mr-3", "mr-1", "mr-4", "mr-0"];

const SECURE_KEYS = [
  ...navLinks.map((link, idx) => ({
    ...link,
    keyChar: String(idx + 1),
    toothMargin: TOOTH_OFFSETS[idx] || "mr-0",
  })),
  { path: "/press", label: "Press", keyChar: "8", toothMargin: TOOTH_OFFSETS[7] },
  { path: "/contact", label: "Request Demo", keyChar: "9", isCta: true, toothMargin: TOOTH_OFFSETS[8] },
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

function KeyCapIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="8" cy="15" r="4" />
      <path d="M10.85 12.15L19 4" />
      <path d="M18 5l2 2" />
      <path d="M15 8l2 2" />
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
      }, 220);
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

  return (
    <>
      <style>{`
        /* Key Bow (Circular/Hexagonal Key Head at top) */
        .key-bow {
          background: radial-gradient(circle at 35% 25%, #1e293b 0%, #0f172a 58%, #070b16 100%);
          border: 2px solid rgba(99, 102, 241, 0.45);
          box-shadow:
            0 12px 30px rgba(15, 23, 42, 0.38),
            inset 0 2px 4px rgba(255, 255, 255, 0.14),
            inset 0 -4px 10px rgba(2, 6, 23, 0.7);
        }

        /* Key Blade Spine */
        .key-spine {
          background: linear-gradient(90deg, #090e1d 0%, #111a33 55%, #0c1326 100%);
          border-right: 2px solid rgba(99, 102, 241, 0.35);
          box-shadow: 6px 0 22px rgba(15, 23, 42, 0.22);
        }

        /* Individual Key Tooth Button */
        .key-tooth {
          position: relative;
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 8px 12px 8px 10px;
          border-radius: 0 10px 10px 0;
          background: linear-gradient(90deg, #111a33 0%, #192547 100%);
          border: 1px solid rgba(129, 140, 248, 0.28);
          border-left: none;
          box-shadow:
            0 3px 0 #050814,
            4px 4px 12px rgba(15, 23, 42, 0.22),
            inset 0 1px 0 rgba(255, 255, 255, 0.1);
          color: #cbd5e1;
          text-decoration: none;
          transition: transform 0.12s ease, box-shadow 0.12s ease, border-color 0.18s ease, background 0.18s ease, color 0.18s ease;
          cursor: pointer;
        }

        .key-tooth:hover {
          transform: translateX(3px);
          border-color: rgba(56, 189, 248, 0.65);
          color: #ffffff;
          background: linear-gradient(90deg, #162244 0%, #1e3161 100%);
        }

        .key-tooth:active,
        .key-tooth.key-pressed {
          transform: translateX(5px) translateY(1px);
          box-shadow:
            0 1px 0 #050814,
            2px 2px 8px rgba(56, 189, 248, 0.35),
            inset 0 1px 0 rgba(255, 255, 255, 0.08);
        }

        .key-tooth.key-active {
          transform: translateX(4px);
          background: linear-gradient(90deg, #1b2a52 0%, #243b73 100%);
          border-color: rgba(56, 189, 248, 0.78);
          color: #ffffff;
          box-shadow:
            0 2px 0 #050814,
            0 0 18px rgba(56, 189, 248, 0.28),
            inset 0 1px 0 rgba(125, 211, 252, 0.28);
        }

        .key-tooth-cta {
          background: linear-gradient(90deg, #4338ca 0%, #0284c7 100%);
          border-color: rgba(125, 211, 252, 0.65);
          color: #ffffff;
          box-shadow:
            0 3px 0 #1e1b4b,
            4px 6px 16px rgba(79, 70, 229, 0.35),
            inset 0 1px 0 rgba(255, 255, 255, 0.28);
        }

        .key-tooth-cta:hover {
          background: linear-gradient(90deg, #4f46e5 0%, #0ea5e9 100%);
          color: #ffffff;
        }

        .key-num {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 22px;
          height: 22px;
          flex-shrink: 0;
          border-radius: 5px;
          font-family: var(--font-mono);
          font-size: 11px;
          font-weight: 700;
          background: #070b16;
          color: #94a3b8;
          border: 1px solid rgba(148, 163, 184, 0.28);
          transition: all 0.18s ease;
        }

        .key-tooth:hover .key-num,
        .key-tooth.key-active .key-num {
          color: #38bdf8;
          border-color: rgba(56, 189, 248, 0.7);
          background: rgba(56, 189, 248, 0.14);
        }

        .key-tooth-cta .key-num {
          background: rgba(15, 23, 42, 0.45);
          color: #ffffff;
          border-color: rgba(255, 255, 255, 0.35);
        }
      `}</style>

      {/* Mobile Top Bar (< 1024px) */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 h-[60px] bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 flex items-center justify-between shadow-xs">
        <Link to="/" className="flex items-center gap-2.5 no-underline" onClick={closeMobile}>
          <img src="/Logo.png" alt="QuantZen logo" className="w-8 h-8 object-contain rounded-lg" />
          <div className="flex flex-col leading-none">
            <span className="text-[16px] font-extrabold tracking-tight text-slate-900">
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
            className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold no-underline shadow-sm"
          >
            Demo
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle Secure Key navigation"
            aria-expanded={mobileOpen}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-slate-50 text-slate-800 text-xs font-mono"
          >
            <KeyCapIcon size={13} />
            <span>{mobileOpen ? "CLOSE" : "KEY NAV"}</span>
          </button>
        </div>
      </header>

      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-xs"
          onClick={closeMobile}
          aria-hidden="true"
        />
      )}

      {/* Left-Side Physical Key Silhouette Sidebar */}
      <aside
        aria-label="Secure Key Navigation"
        className={`fixed top-0 left-0 bottom-0 z-50 w-[252px] flex flex-col py-3 pl-2.5 pr-1 pointer-events-none transition-transform duration-200 ease-out ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="pointer-events-auto flex flex-col h-full">
          {/* KEY BOW (Rounded circular/oval head of the key) */}
          <div className="key-bow relative rounded-[34px] px-4 pt-3 pb-4 flex flex-col items-center text-center shrink-0">
            {/* Keyring Eyelet */}
            <div
              className="w-6 h-3 rounded-full bg-white/90 border-2 border-indigo-400/60 shadow-inner mb-2.5"
              aria-hidden="true"
            />
            <Link to="/" onClick={closeMobile} className="flex items-center gap-2.5 no-underline">
              <img
                src="/Logo.png"
                alt="QuantZen logo"
                className="w-9 h-9 object-contain rounded-xl bg-white/95 p-1 shadow-sm"
              />
              <div className="flex flex-col items-start leading-tight">
                <span className="text-[18px] font-extrabold tracking-tight text-white">
                  <QuantZenMark tmClassName="text-sky-400" />
                </span>
                <span className="text-[9px] font-semibold tracking-[0.08em] uppercase text-slate-400">
                  by QuantNexus
                </span>
              </div>
            </Link>

            <div className="mt-3 w-full flex items-center justify-between px-2.5 py-1 rounded-full bg-[#040710] border border-slate-700/70">
              <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] font-semibold tracking-[0.08em] uppercase text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Secure Key
              </span>
              <span className="font-mono text-[9px] text-slate-300 uppercase tracking-wider">
                Press 1-9
              </span>
            </div>
          </div>

          {/* KEY COLLAR (Neck tapering from Key Bow to Key Blade) */}
          <div className="flex items-center pl-4 shrink-0" aria-hidden="true">
            <div className="w-[108px] h-2.5 bg-gradient-to-b from-[#1a2544] to-[#0f172a] border-x border-indigo-400/35" />
          </div>

          {/* KEY BLADE & PROTRUDING KEY TEETH */}
          <div className="flex-1 flex min-h-0">
            {/* Machined Key Spine (left shaft) */}
            <div className="key-spine w-4 rounded-bl-2xl shrink-0 ml-1" aria-hidden="true" />

            {/* Key Teeth Stack (each nav item is a protruding tooth on the right edge) */}
            <nav
              className="flex-1 flex flex-col justify-between py-1 overflow-y-auto pr-1"
              aria-label="Main navigation"
            >
              <div className="flex flex-col gap-1.5">
                {SECURE_KEYS.map((item) => {
                  const active = isRouteActive(item.path);
                  const pressed = pressedKey === item.keyChar;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={() => triggerKeyNav(item)}
                      className={`key-tooth ${item.toothMargin} ${
                        item.isCta ? "key-tooth-cta mt-1" : ""
                      } ${active && !item.isCta ? "key-active" : ""} ${
                        pressed ? "key-pressed" : ""
                      }`}
                    >
                      <span className="key-num" aria-hidden="true">
                        {item.keyChar}
                      </span>
                      <span className="text-[12.5px] font-semibold tracking-tight flex-1 truncate">
                        {item.label}
                      </span>
                      {active && !item.isCta && (
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]"
                          aria-hidden="true"
                        />
                      )}
                    </NavLink>
                  );
                })}
              </div>

              {/* Key Blade Tip */}
              <div className="mt-2 mr-3 rounded-r-xl rounded-bl-xl bg-[#0b1122] border border-l-0 border-indigo-500/25 px-3 py-2 flex items-center justify-between shadow-md">
                <span className="font-mono text-[9.5px] text-slate-400 uppercase tracking-wider">
                  1-Key Nav
                </span>
                <div className="flex items-center gap-1.5">
                  <a
                    href={SOCIAL_LINKS.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow QuantZen on X"
                    className="w-6 h-6 rounded-md bg-slate-900 border border-slate-700/70 flex items-center justify-center text-slate-300 hover:text-sky-400 hover:border-sky-400/50 transition-colors"
                  >
                    <XIcon />
                  </a>
                  <a
                    href={SOCIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow QuantZen on LinkedIn"
                    className="w-6 h-6 rounded-md bg-slate-900 border border-slate-700/70 flex items-center justify-center text-slate-300 hover:text-sky-400 hover:border-sky-400/50 transition-colors"
                  >
                    <LinkedInIcon />
                  </a>
                </div>
              </div>
            </nav>
          </div>
        </div>
      </aside>
    </>
  );
}
