# Sai Teja Venkata Vinay Adapa — Portfolio

A **Full-Stack & Backend Engineering** portfolio built with **React 19**, **Vite 6**, **Tailwind CSS v4**, **Framer Motion**, and **Three.js**.

**[Live Portfolio](https://saidevhack.github.io/Sai-Teja-Venkata-Vinay-Adapa/)**

## Highlights

- **Pure Tailwind CSS v4 architecture** — centralized design tokens in `src/index.css` (`@theme inline`) with crisp **dark** and **light** themes (`Sun / Moon` pill toggle).
- **Interactive 3D Hero scene** — dual R760 server racks, rear-routed signal cabling, floating AI mesh wave, `OrbitControls` 360° rotation, and a regex-powered preview chat bar that navigates smoothly to every section (`projects`, `skills`, `about`, `experience`, `contact`).
- **Floating glass pill navbar** — animated `layoutId` active indicator, inverted `ST` monogram badge, and responsive mobile drawer.
- **Featured Projects (6)** — **IntelliAgents AutoAuth**, **FlashGate**, **Qwen3-8B Cyber Agent**, **CodexAssistant**, **DevBridge IDE**, and **CareerNexus** with live screenshots and architecture previews.
- **Experience, About & Skills** — clean 2-column **SuperCommands** experience card, backend-first competency overview, grouped technical skills, and education (`B.Tech CSE, 2026`).
- **Contact form** — client-side validation, character counter, copyable email address, and prefilled `mailto:` submission.

## Typography & Theme

- **Fonts:** `Geist` (UI/body) + `JetBrains Mono` (code/labels/metrics) via Google Fonts.
- **Palette:** Soft muted gold accent on dark carbon (`#0e0e0c`) / warm alabaster light (`#f8f8f6`).

## Development

Requires **Node.js 20+**:

```sh
npm ci
npm run dev
```

Vite serves the app under `/Sai-Teja-Venkata-Vinay-Adapa/`.

## Checks & Production Build

```sh
npm test
npm run lint
npm run build
npm run preview
```

## Structure

- `src/app/` — application shell & page composition (`App.jsx`, `PortfolioPage.jsx`)
- `src/components/layout/` — `Navbar.jsx`, `Footer.jsx`
- `src/features/` — `hero/`, `projects/`, `about/`, `experience/`, `contact/`
- `src/theme/` — theme provider, policy, and pill toggle
- `src/content/` — profile, navigation, and experience records
- `src/index.css` — sole stylesheet (`@import "tailwindcss"`, `@theme inline` tokens, base styles)
