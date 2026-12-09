<div align="center">

<img src="docs/assets/readme-banner.svg" width="100%" alt="Life Care Pharmacy project banner" />

# Life Care Pharmacy

**A responsive pharmacy inventory, billing and reporting prototype.**

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white) ![Tailwind](https://img.shields.io/badge/Tailwind-CSS%204-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)

[Features](#features) · [Architecture](#project-structure) · [Run locally](#run-locally) · [Security](#important-limitations) · [Next steps](#roadmap)

</div>

## Overview

Life Care Pharmacy explores workflows a pharmacy might need in a single application: tracking medicines, monitoring stock, preparing invoices and reviewing sales. The interface supports mobile- and desktop-style views.

> **Project status: demonstration prototype.** Data is stored in browser `localStorage` with seeded mock records. It does not use a production backend, secure authentication service, or a shared database. **Do not use for real prescriptions, customers, financial records or pharmacy operations.**

## Features

| Area | Source-code functionality |
| --- | --- |
| Medicine catalog | Add, edit, list and manage medicine entries |
| Inventory | Quantities, batch information and expiry dates |
| Billing | Cart, checkout, invoice totals, discount and tax handling |
| Sales | Sales history and reports |
| Notifications | Low-stock, out-of-stock, expiring and expired medicine alerts |
| Presentation | Dashboard, settings, mobile/desktop UI and dark mode |
| Demo persistence | Browser local storage and sample data |

## Project structure

```text
src/
├── App.tsx                     # Application shell and navigation
├── components/                 # Dashboard, billing, inventory, reports...
├── context/PharmacyContext.tsx # Demo state, persistence and login
├── data/mockData.ts            # Seed/demo records
└── types.ts                    # Shared TypeScript interfaces
```

## Run locally

**Prerequisite:** A recent Node.js release with npm.

```bash
git clone https://github.com/L1F24BSCS0236/Life-Care-pharmacy-app.git
cd Life-Care-pharmacy-app
npm install
npm run dev
```

Open the local URL printed by Vite. `npm run build` generates a production frontend bundle, but **this does not make the application production-secure**.

## Important limitations

- The login flow is simulated in the frontend; the code contains a demonstration password and exposes a password via its recovery flow. This must be replaced with secure server-side authentication.
- Records are stored in `localStorage` and are not suitable for multi-user synchronization, security or reliable production backups.
- The project has no verified production deployment or automated end-to-end test report.
- API setup text in the original AI Studio template is not evidence that this prototype offers AI features.

## Roadmap

- [ ] Replace demonstration login and password recovery
- [ ] Add a Python backend (for example, FastAPI) and PostgreSQL
- [ ] Enforce role-based permissions and server-side validation
- [ ] Add database migrations, logging and automated tests
- [ ] Add a privacy-safe demonstration dataset, screenshots and a demo video
- [ ] Document accessibility, deployment and recovery processes

## Credits

Built as a portfolio/learning prototype with Google AI Studio tooling referenced in the source template. Third-party packages retain their own licenses.

---

<div align="center"><sub>Exploring useful workflows through practical React and TypeScript development.</sub></div>
