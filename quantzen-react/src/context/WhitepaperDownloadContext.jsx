import { createContext, useContext, useState, useCallback } from "react";
import WhitepaperDownloadModal from "../components/WhitepaperDownloadModal";

const WhitepaperDownloadContext = createContext({
  openDownloadModal: () => {},
});

export function WhitepaperDownloadProvider({ children }) {
  const [request, setRequest] = useState(null);

  const openDownloadModal = useCallback((whitepaper, source = "whitepapers") => {
    if (!whitepaper) return;
    setRequest({ whitepaper, source });
  }, []);

  const closeDownloadModal = useCallback(() => {
    setRequest(null);
  }, []);

  return (
    <WhitepaperDownloadContext.Provider value={{ openDownloadModal }}>
      {children}
      <WhitepaperDownloadModal request={request} onClose={closeDownloadModal} />
    </WhitepaperDownloadContext.Provider>
  );
}

export function useWhitepaperDownload() {
  return useContext(WhitepaperDownloadContext);
}
