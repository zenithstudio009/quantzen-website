import { createContext, useContext, useState, useCallback, useEffect } from "react";
import WhitepaperDownloadModal from "../components/WhitepaperDownloadModal";

const STORAGE_KEY = "qz_unlocked_whitepapers_v1";

const WhitepaperDownloadContext = createContext({
  openDownloadModal: () => {},
  markUnlocked: () => {},
  isWhitepaperUnlocked: () => false,
});

export function WhitepaperDownloadProvider({ children }) {
  const [request, setRequest] = useState(null);
  const [unlockedSlugs, setUnlockedSlugs] = useState([]);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setUnlockedSlugs(parsed.filter((s) => typeof s === "string"));
        }
      }
    } catch {
      // Ignore storage access errors in restricted browsers
    }
  }, []);

  const markUnlocked = useCallback((slug) => {
    if (!slug) return;
    setUnlockedSlugs((prev) => {
      if (prev.includes(slug)) return prev;
      const next = [...prev, slug];
      try {
        window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  }, []);

  const isWhitepaperUnlocked = useCallback(
    (slug) => Boolean(slug && unlockedSlugs.includes(slug)),
    [unlockedSlugs]
  );

  const openDownloadModal = useCallback((whitepaper, source = "whitepapers") => {
    if (!whitepaper) return;
    setRequest({ whitepaper, source });
  }, []);

  const closeDownloadModal = useCallback(() => {
    setRequest(null);
  }, []);

  return (
    <WhitepaperDownloadContext.Provider
      value={{ openDownloadModal, markUnlocked, isWhitepaperUnlocked }}
    >
      {children}
      <WhitepaperDownloadModal request={request} onClose={closeDownloadModal} />
    </WhitepaperDownloadContext.Provider>
  );
}

export function useWhitepaperDownload() {
  return useContext(WhitepaperDownloadContext);
}
