import { useWhitepaperDownload } from "../context/WhitepaperDownloadContext";

export default function WhitepaperContentGate({ whitepaper, children }) {
  const { isWhitepaperUnlocked } = useWhitepaperDownload();

  if (!whitepaper || isWhitepaperUnlocked(whitepaper.slug)) {
    return children;
  }

  return null;
}
