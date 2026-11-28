import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { LANGUAGES } from "../i18n/translations";
import { useLanguage } from "../i18n/LanguageContext";

function CircularFlag({ code, size = 18 }) {
  switch (code) {
    case "en":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" className="shrink-0 rounded-full ring-1 ring-black/10" aria-hidden="true">
          <clipPath id={`clip-en-${size}`}><circle cx="12" cy="12" r="12" /></clipPath>
          <g clipPath={`url(#clip-en-${size})`}>
            <rect x="0" y="0" width="12" height="24" fill="#2563EB" />
            <rect x="12" y="0" width="12" height="24" fill="#EF4444" />
          </g>
        </svg>
      );
    case "es":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" className="shrink-0 rounded-full ring-1 ring-black/10" aria-hidden="true">
          <clipPath id={`clip-es-${size}`}><circle cx="12" cy="12" r="12" /></clipPath>
          <g clipPath={`url(#clip-es-${size})`}>
            <rect x="0" y="0" width="24" height="6.5" fill="#EF4444" />
            <rect x="0" y="6.5" width="24" height="11" fill="#FACC15" />
            <rect x="0" y="17.5" width="24" height="6.5" fill="#EF4444" />
          </g>
        </svg>
      );
    case "it":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" className="shrink-0 rounded-full ring-1 ring-black/10" aria-hidden="true">
          <clipPath id={`clip-it-${size}`}><circle cx="12" cy="12" r="12" /></clipPath>
          <g clipPath={`url(#clip-it-${size})`}>
            <rect x="0" y="0" width="8" height="24" fill="#16A34A" />
            <rect x="8" y="0" width="8" height="24" fill="#FFFFFF" />
            <rect x="16" y="0" width="8" height="24" fill="#EF4444" />
          </g>
        </svg>
      );
    case "pt":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" className="shrink-0 rounded-full ring-1 ring-black/10" aria-hidden="true">
          <clipPath id={`clip-pt-${size}`}><circle cx="12" cy="12" r="12" /></clipPath>
          <g clipPath={`url(#clip-pt-${size})`}>
            <rect x="0" y="0" width="24" height="12" fill="#16A34A" />
            <rect x="0" y="12" width="24" height="12" fill="#FACC15" />
          </g>
        </svg>
      );
    case "fr":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" className="shrink-0 rounded-full ring-1 ring-black/10" aria-hidden="true">
          <clipPath id={`clip-fr-${size}`}><circle cx="12" cy="12" r="12" /></clipPath>
          <g clipPath={`url(#clip-fr-${size})`}>
            <rect x="0" y="0" width="8" height="24" fill="#1D4ED8" />
            <rect x="8" y="0" width="8" height="24" fill="#FFFFFF" />
            <rect x="16" y="0" width="8" height="24" fill="#EF4444" />
          </g>
        </svg>
      );
    case "de":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" className="shrink-0 rounded-full ring-1 ring-black/10" aria-hidden="true">
          <clipPath id={`clip-de-${size}`}><circle cx="12" cy="12" r="12" /></clipPath>
          <g clipPath={`url(#clip-de-${size})`}>
            <rect x="0" y="0" width="24" height="8" fill="#1E293B" />
            <rect x="0" y="8" width="24" height="8" fill="#EF4444" />
            <rect x="0" y="16" width="24" height="8" fill="#FACC15" />
          </g>
        </svg>
      );
    case "ja":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" className="shrink-0 rounded-full ring-1 ring-black/10" aria-hidden="true">
          <clipPath id={`clip-ja-${size}`}><circle cx="12" cy="12" r="12" /></clipPath>
          <g clipPath={`url(#clip-ja-${size})`}>
            <rect x="0" y="0" width="12" height="24" fill="#FFFFFF" />
            <rect x="12" y="0" width="12" height="24" fill="#EF4444" />
          </g>
        </svg>
      );
    case "ko":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" className="shrink-0 rounded-full ring-1 ring-black/10" aria-hidden="true">
          <clipPath id={`clip-ko-${size}`}><circle cx="12" cy="12" r="12" /></clipPath>
          <g clipPath={`url(#clip-ko-${size})`}>
            <rect x="0" y="0" width="24" height="12" fill="#EF4444" />
            <rect x="0" y="12" width="24" height="12" fill="#1D4ED8" />
          </g>
        </svg>
      );
    default:
      return null;
  }
}

export default function LanguageSwitcher({ direction = "down", align = "right", compact = false }) {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  const current = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  useEffect(() => {
    const onOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onOutside);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onOutside);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div ref={wrapRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select language"
        className={`inline-flex items-center rounded-full border border-slate-200/90 bg-white hover:border-indigo-300 hover:bg-slate-50 text-slate-700 font-medium transition-colors cursor-pointer min-h-[38px] ${
          compact ? "gap-1.5 px-2.5 py-1.5 text-[11.5px]" : "gap-2 px-3.5 py-2 text-[13px]"
        }`}
      >
        <CircularFlag code={current.code} size={17} />
        <span className="whitespace-nowrap">{compact ? current.code.toUpperCase() : current.label}</span>
        <ChevronDown size={13} className={`text-slate-400 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Language options"
          className={`absolute z-50 w-[198px] max-w-[calc(100vw-24px)] rounded-2xl border border-slate-200/95 bg-white shadow-[0_16px_44px_rgba(15,23,42,0.14)] overflow-hidden divide-y divide-slate-100 ${
            direction === "up" ? "bottom-full mb-2" : "top-full mt-2"
          } ${align === "left" ? "left-0" : "right-0"}`}
        >
          {LANGUAGES.map((item) => {
            const active = item.code === lang;
            return (
              <button
                key={item.code}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  setLang(item.code);
                  setOpen(false);
                }}
                className={`w-full min-h-[44px] flex items-center gap-3 px-4 py-2.5 text-left text-[14px] bg-white hover:bg-slate-50 transition-colors cursor-pointer border-0 ${
                  active ? "text-[#2563EB] font-semibold" : "text-slate-800 font-normal"
                }`}
              >
                <CircularFlag code={item.code} size={18} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
