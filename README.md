# ARUNIKA EXPLORER

A responsive **Travel Discovery & Expedition Planning** web application showcasing curated Indonesian archipelago and global destinations with verified geographic data, interactive OpenStreetMap mapping, day-by-day trip planning, and bilingual support (English / Indonesian).

---

## Features

- **Destination Discovery & Detail Views** — Browse and inspect destinations including Raja Ampat, Komodo, Bali, Nusa Penida, Mount Bromo, Wakatobi, Kyoto, Lofoten, and Machu Picchu with curated imagery and expedition metadata.
- **Interactive Map Exploration** — Pan and explore destination pins powered by **Leaflet** and OpenStreetMap (`LeafletMapView`, `InteractiveMapPage`).
- **Day-by-Day Trip Planner** — Build and organize custom itineraries and schedules for selected destinations (`TripPlannerPage`).
- **Personal Dashboard & Persistence** — Save favorites, manage trips, track itinerary items, budget entries, and support tickets (`DashboardPage`).
  - **Guest Mode (Default):** Works immediately with zero backend setup using browser `localStorage`.
  - **Cloud Sync (Optional):** Connect **Supabase** (Auth + PostgreSQL with Row Level Security) for persistent multi-device storage.
- **Travel Journal & Help Center** — Read editorial expedition articles (`JournalPage`, `JournalArticlePage`), browse FAQs (`HelpCenterPage`), and submit inquiries (`InquirySection`).
- **Bilingual Interface** — Built-in English and Indonesian translations (`src/i18n/translations.ts`).

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | React 19, TypeScript |
| Build Tool | Vite 8 |
| Styling | Tailwind CSS 4 |
| Mapping | Leaflet (`leaflet`, `@types/leaflet`) |
| Icons | Lucide React |
| Backend / Auth (Optional) | Supabase (`@supabase/supabase-js`, PostgreSQL + RLS) |
| Deployment | Vercel (SPA rewrite configured in `vercel.json`) |

---

## Project Structure

```text
arunika-explorer/
├── public/
│   └── assets/images/        # Destination photography & media assets
├── src/
│   ├── components/           # UI sections & pages (Explore, Map, Planner, Dashboard, Journal, Help)
│   ├── data/                 # Destination & Help Center structured data
│   ├── i18n/                 # Bilingual translations (EN / ID)
│   ├── services/             # Supabase client & local/cloud platform store
│   ├── types/                # TypeScript interfaces & domain types
│   ├── utils/                # Expedition logic & unit tests
│   ├── App.tsx               # Main application shell & routing
│   ├── index.css             # Global styles & Tailwind entry
│   └── main.tsx              # React DOM entry point
├── supabase/
│   └── schema.sql            # PostgreSQL schema & Row Level Security policies
├── .env.example              # Environment variable template
├── index.html                # HTML entry, SEO & Open Graph metadata
├── package.json              # Scripts & dependencies
├── tsconfig.json             # TypeScript configuration
├── vercel.json               # Vercel SPA rewrite rules
└── vite.config.ts            # Vite configuration
```

---

## Getting Started

### Prerequisites

- **Node.js** (v18+ recommended)
- **npm** (or Bun, as `bun.lock` is included)

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables (Optional)

Copy `.env.example` to `.env.local` if you want to enable optional integrations:

```bash
cp .env.example .env.local
```

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | No | Supabase project URL for cloud Auth & database persistence |
| `VITE_SUPABASE_ANON_KEY` | No | Supabase public anon key |
| `VITE_FORMSPREE_ENDPOINT` | No | Formspree endpoint for inquiry & newsletter form submissions |
| `VITE_WHATSAPP_NUMBER` | No | WhatsApp concierge number in international format without `+` (e.g., `628110000000`) |
| `GEMINI_API_KEY` | No | Server-side key if extending with server routes |
| `APP_URL` | No | Hosted application URL |

> Without Supabase keys configured, the app runs seamlessly in **Guest Mode** using browser `localStorage`.

### 3. Run Locally

```bash
npm run dev
```

Open the local URL shown in your terminal (default: `http://localhost:3000`).

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm run clean` | Remove build artifacts (`dist`, `server.js`) |

---

## Optional Supabase Setup

To enable user accounts and cloud persistence:

1. Create a new project in Supabase.
2. Open the **SQL Editor** and execute `supabase/schema.sql`. This creates the following tables with **Row Level Security (RLS)** enabled:
   - `profiles`
   - `favorites`
   - `trips`
   - `itinerary_items`
   - `budget_items`
   - `support_tickets`
   - `ticket_messages`
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to `.env.local` (and to your hosting provider's environment settings when deploying).

---

## Deployment

This project is pre-configured for **Vercel** via `vercel.json` (SPA fallback rewrite to `/index.html`):

1. Push this repository to GitHub (excluding `.env.local`, `node_modules/`, and any temporary `.aistudio/` folder).
2. Import the repository into Vercel.
3. Add any optional `VITE_*` environment variables in Project Settings.
4. Click **Deploy**.

---

## Portfolio Note

Once deployed, add your live demo URL to the GitHub repository's **About** section and capture a few screenshots to showcase the Explore, Interactive Map, and Trip Planner views.
