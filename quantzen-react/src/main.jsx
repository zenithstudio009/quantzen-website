import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./styles/global.css";
import App from "./App.jsx";

const container = document.getElementById("root");
const hasPrerenderedMarkup =
  container &&
  container.firstElementChild !== null &&
  !container.innerHTML.includes("<!--SSR_OUTLET-->");

const appTree = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

if (hasPrerenderedMarkup) {
  hydrateRoot(container, appTree);
} else {
  createRoot(container).render(appTree);
}
