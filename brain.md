# Architecture and Engineering Reference (`brain.md`)

Concise internal reference for **Personal Digital Universe** (Neha Vinod Borkar). Keep all entries factual and synchronized with the repository.

---

## 1. Project Identity and Decisions

| Field | Value |
| :--- | :--- |
| Owner | Neha Vinod Borkar (`nehaborkar2408@gmail.com`) |
| Institution | D.Y. Patil College of Engineering and Innovation, Varale |
| Program | B.Tech — Computer Engineering (Second Year, Semester 2) |
| Academic Record | `9.27` CGPA · `9.50` Semester 1 SGPA |
| GitHub | `https://github.com/nehuub08-code` |
| LinkedIn | `https://www.linkedin.com/in/neha-borkar-a6a6ba390/` |
| WhatsApp | `+91 9529604668` (`https://wa.me/919529604668`) |
| Application Type | React 19 + TypeScript SPA with Express proxy for Gemini API |

**Explicit Product Decisions:**
- Admin dashboard and Command Terminal were removed by request and must not be re-introduced.
- Firebase and external databases are intentionally absent; portfolio data is sourced from `src/data/seed.ts`.
- Dark/Light theming is supported via CSS variables (`html.light`) persisted in `localStorage` under `pdu_theme_v1`.

---

## 2. System Map

```text
Client (React 19 + TypeScript + Tailwind CSS v4)
  ├── src/main.tsx                   Root mount
  ├── src/App.tsx                    State router, header, theme toggle, modal orchestration
  ├── src/components/
  │   ├── PublicPages.tsx            11 page views
  │   ├── Overlays.tsx               CommandSearchModal, CertificateLightbox, PersonalAIAssistant
  │   └── ui.tsx                     StatusBadge, GlassCard, EmptyState, ToastContainer,
  │                                  SimpleMarkdown, OrbitalUniverseVisual
  ├── src/data/seed.ts               Canonical portfolio data
  ├── src/types.ts                   Shared types, status unions, SKILL_CATEGORIES (7)
  └── src/utils/
      ├── portfolioLogic.ts          Pure functions (headings, search, AI context, validation, URLs)
      ├── portfolioLogic.test.ts     Unit test suite (5/5 passing)
      └── storage.ts                 Theme persistence and seed loader

Server (Express in server.ts, default port 3000)
  ├── GET  /api/health               Returns { ok: true, aiConfigured: boolean }
  ├── POST /api/ai/chat              Validates query (1–1,200 chars), truncates context (28KB),
  │                                  calls @google/genai (gemini-helium, store: false), retry backoff
  └── Dev: vite.middlewares          Prod: serves dist/ with SPA fallback to dist/index.html
```

---

## 3. State Routes (`src/App.tsx`)

| Route Key | Component | Responsibility |
| :--- | :--- | :--- |
| `home` | `HomePage` | Hero, orbital navigation, KPI strip, pillar cards, projects, focus summary, certificate preview |
| `about` | `AboutPage` | Personal intro, education, interests, values, career goals |
| `professional` | `ProfessionalPage` | Academic snapshot, SmartBridge internship, achievements, certificates, skills, GitHub repos |
| `certificates` | `CertificatesPage` | Filterable gallery of 5 certificate images and lightbox modal |
| `projects` | `ProjectsPage` | Project directory (`agentos`, `skillmatch`) |
| `project-detail:<id>` | `ProjectDetailPage` | 5-stage `agentos` architecture inspector; `skillmatch` docs-pending view |
| `journey` | `JourneyPage` | 9.50 SGPA / 9.27 CGPA, 4 phases, 7-row skill matrix, 7 soft skills, summary statement |
| `building` | `CurrentlyBuildingPage` | Current focus and upcoming tracks (Research Paper, ML, Deep Learning, LLM & AI Agents) |
| `knowledge` / `article:<id>` | `KnowledgeHubPage` | Published Markdown articles (`art-1`, `art-2`) |
| `techlab` / `lab-detail:<id>` | `TechLabPage` | Lab notes (`lab-1`, `lab-2`) accessible via search and internal links |
| `contact` | `ContactPage` | Direct contact cards and validated form generating `mailto:` and `wa.me` links |

---

## 4. Certificate Asset Mapping (`public/assets/aistudio/`)

Served at `/assets/aistudio/<filename>`:

1. `WhatsApp_Image_2026-12-24_at_16.55.24__1__6b51bc72.jpeg` — AWS Certified ML Engineer Associate (MLA-C01) Cert Prep (LinkedIn Learning, Nov 12, 2026, ID `5868c443dcfc7705b35e4bed8731e9a092a5f956dde13ae5efea94c16c43b330`)
2. `WhatsApp_Image_2026-12-24_at_16.54.53__1__872f5de0.jpeg` — Virtual Internship Program, AI Specialist (BFSI Track) (SmartBridge & nasscom FutureSkills Prime, Nov 28, 2026, ID `VIP-BFSI-2026-0347`)
3. `WhatsApp_Image_2026-12-24_at_16.55.09__1__774049ec.jpeg` — Intro to Deep Learning (Kaggle, Oct 13, 2026)
4. `WhatsApp_Image_2026-12-24_at_16.54.33__1__bfb78d05.jpeg` — Introduction to Modern AI (Cisco Networking Academy, Sep 17, 2026)
5. `WhatsApp_Image_2026-12-24_at_16.54.29__1___1__9256054d.jpeg` — Python for Data Science (Elite) (NPTEL, IIT Madras SWAYAM, Jan–Feb 2026, ID `NPTEL26CS80S466202739`)

---

## 5. Theme Tokens (`src/index.css`)

| Token | Dark (`:root`) | Light (`html.light`) |
| :--- | :--- | :--- |
| `--bg-page` | `#080b14` | `#f5f7fc` |
| `--bg-surface` | `#0e1423` | `#eef2fa` |
| `--bg-card-solid` | `#131b2c` | `#ffffff` |
| `--text-primary` | `#f5f7ff` | `#0f172a` |
| `--text-secondary` | `#a0aec0` | `#475569` |
| Accent Overrides | `#4F8CFF`, `#8B5CF6`, `#22D3EE`, `#10B981` | `#2563eb`, `#6d28d9`, `#0e7490`, `#047857` |

Fonts: `Space Grotesk` (headings), `Inter` (body), `JetBrains Mono` (code/metadata). Animations honor `prefers-reduced-motion: reduce`.

---

## 6. Engineering Invariants

1. Keep `GEMINI_API_KEY` strictly server-side in `server.ts`; never prefix secrets with `VITE_`.
2. Exclude draft articles from both `buildSearchIndex` and `buildPublicAiContext`.
3. Keep project and module status labels accurate (`Planned`, `Experimental`, `Unverified` vs. `Implemented`).
4. Render Markdown exclusively through `SimpleMarkdown` (no `dangerouslySetInnerHTML`).
5. Pass outbound links through `sanitizeExternalUrl` (`http://` and `https://` only).
6. Do not re-add the Admin Panel or Command Terminal unless explicitly requested.
7. Run unit tests, type-check, and build after any application code modification.

---

## 7. Standard Commands

```bash
npm run dev                                           # Start Express + Vite on http://localhost:3000
npx --yes tsx --test src/utils/portfolioLogic.test.ts # Execute unit tests (5/5)
npm run lint                                          # Type-check with tsc --noEmit
npm run build                                         # Build production bundle to dist/
NODE_ENV=production npx tsx server.ts                 # Serve production build
```

---

## 8. Open Technical Debt

- `metadata.json` still references the removed terminal shell and local admin dashboard.
- `public/assets/aistudio/Personal_Digital_Universe__3__146338e2.jsx` is an unimported reference file.
- `src/components/PublicPages.tsx` (~2,110 lines) can be split into per-page modules.
- `POST /api/ai/chat` accepts client-supplied `publicContext`; move context loading server-side and add rate limiting before wide public hosting.
- `profile.resumeUrl` and `profile.resumeFileName` are currently empty.
- Routing uses `useState`; migrating to URL-synced routing enables shareable deep links.
- No `LICENSE` file exists (`"private": true` in `package.json`).
- Copy verified screenshots from `.playwright-cli/` to `docs/screenshots/` to embed inside `README.md`.
