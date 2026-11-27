# QuantZen™ — Website by QuantNexus Technology Private Limited

This is the React + Vite frontend for **QuantZen™** (`www.quantzenpqc.com`), developed by **QuantNexus Technology Private Limited** (`CIN: U63999KA2026PTC222762`).

## Getting started

```bash
npm install
npm run dev
```

To lint and build for production:

```bash
npm run lint
npm run build
```

## Key structure

- `src/App.jsx` — React Router routes (`/`, `/whynow`, `/product`, `/security`, `/use-cases`, `/deployment`, `/about`, `/press`, `/contact`, and legal pages)
- `src/components/` — Shared layout (`Header`, `Footer`, `QuantumReadinessSection`), architecture diagrams, and home sections
- `src/data/` — Navigation links (`navLinks.js`) and sector use cases (`useCases.js`)
- `src/pages/` — Page modules covering platform architecture, security model, deployment, company profile, press credentials, and legal notices
- `../backend/` — Express + MongoDB API handling `/api/contact` and `/api/newsletter`
