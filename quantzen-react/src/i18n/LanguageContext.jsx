import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { TRANSLATIONS, LANGUAGES } from "./translations";

const LanguageContext = createContext({
  lang: "en",
  setLang: () => {},
  tr: TRANSLATIONS.en,
});

const VALID_CODES = new Set(LANGUAGES.map((l) => l.code));

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("qz_lang");
      if (saved && VALID_CODES.has(saved)) {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const setLang = useCallback((nextLang) => {
    if (!VALID_CODES.has(nextLang)) return;
    setLangState(nextLang);
    try {
      window.localStorage.setItem("qz_lang", nextLang);
      document.documentElement.lang = nextLang;
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const tr = TRANSLATIONS[lang] || TRANSLATIONS.en;

  return (
    <LanguageContext.Provider value={{ lang, setLang, tr }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
