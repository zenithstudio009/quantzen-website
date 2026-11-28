import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./styles/global.css";
import App from "./App.jsx";

function normalizePath(p) {
  if (!p || p === "/") return "/";
  return p.replace(/\/+$/, "") || "/";
}

const container = document.getElementById("root");
const hasPrerenderedMarkup =
  container &&
  container.firstElementChild !== null &&
  !container.innerHTML.includes("<!--SSR_OUTLET-->");
const ssrPath = container?.getAttribute("data-ssr-path");
const matchesCurrentRoute =
  !ssrPath || normalizePath(ssrPath) === normalizePath(window.location.pathname);

const appTree = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

if (hasPrerenderedMarkup && matchesCurrentRoute) {
  hydrateRoot(container, appTree);
} else {
  createRoot(container).render(appTree);
}
