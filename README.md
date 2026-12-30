# Parkwise

Parkwise is a web application for discovering places maintained by the National Park Service—including national parks, trails, seashores, historic sites, monuments, preserves, recreation areas, and other NPS units. It provides park details and alerts, state-based discovery, and search by park name.

## Project overview

Parkwise is built as a responsive single-page application. Its main areas include:

- **Explore:** browse NPS-managed places, filter by state, and search by park name.
- **Park details:** view park overview, alerts, and related park information.
- **Location-aware behavior:** initialize the Explore experience using the user's state when location access is available.

## Features

- **Explore parks:** browse NPS-managed places through responsive park cards.
- **State filtering:** narrow the Explore view to parks in the selected state.
- **Park search:** autocomplete by park name and navigate directly to a park.
- **Park details:** view park descriptions, directions, photos, activities, weather, and contact information.
- **Park alerts:** load park alerts with loading, error, empty, and retry states.
- **Location-aware initialization:** use the user's state when location access is available.
- **Responsive navigation:** compact two-row mobile header with state filtering and park search.
- **Activity browsing:** grouped, alphabetized activities with icons and full labels.
- **Dark mode:** switch between light and dark application themes.

## Project structure

```text
.
├── api/
│   └── nps/
│       └── [...path].js       # Vercel catch-all proxy for NPS API requests
├── public/                    # Static public assets
├── src/
│   ├── App.tsx                # Application routes/layout composition
│   ├── AppInitializer.tsx     # Application initialization and shared park state
│   ├── components/
│   │   ├── layout/            # Header, footer, navigation, and page layout
│   │   ├── common/            # Shared application components
│   │   └── ui/                # Reusable UI primitives
│   ├── context/               # Shared React context
│   ├── features/
│   │   ├── explore/           # Explore pages, state filter, and park search
│   │   └── park/              # Park detail and alerts
│   ├── services/              # HTTP, park, alert, location, and initialization services, plus models and constants
│   └── main.tsx               # React entry point
├── vite.config.js
├── package.json
└── README.md
```

Key source areas:

- `src/AppInitializer.tsx` initializes location/state and loads route-specific park data.
- `src/context/StateAndParksContext.ts` exposes shared state and park status.
- `src/features/explore/ParkSearch.tsx` is the navbar park search. It reads the park names from `ParkService` and does not use the shared context.
- `src/services/HttpService.ts` chooses direct or proxied NPS HTTP configuration. It also shares one request between identical GET calls (same URL and query params) that are in flight at the same time.
- `src/services/ParkService.ts`, `AlertsService.ts`, and `LocationService.ts` encapsulate API services. `ParkService.callParkNamesApi()` loads the name and code of every park (`GET /parks?limit=500`) for search.
- `src/services/constants/activity-icons.ts` maps NPS activity names to Lucide icons, with React Icons used only when a suitable Lucide icon is unavailable.
- `api/nps/[...path].js` keeps the NPS key server-side in Vercel deployments.

## Technical stack

- **React 19** — component-based UI
- **TypeScript 6** — application code and type checking
- **Vite 8** — development server and production builds
- **React Router 7** — application routing
- **Axios** — HTTP requests
- **Tailwind CSS 4** — utility-first styling
- **shadcn/ui and Base UI** — accessible UI primitives/components
- **Lucide React** — icons
- **React Icons** — supplemental icon families for activity mappings without suitable Lucide equivalents
- **Vercel Functions** — server-side NPS API proxy
- **ESLint** — source linting

## Local setup

### Prerequisites

- Node.js and npm
- An NPS Developer API key

### Install dependencies

```bash
npm install
```

### Run the frontend

```bash
npm run dev
```

The default script starts Vite. Vite alone does not execute Vercel's `api/nps` function.

### Configure NPS access

Set `useLocalProxy` to `true` in `src/services/HttpService.ts`, then replace:

```ts
const LOCAL_BASE_URL = "<<LOCAL_BASE_URL>>";
const LOCAL_API_KEY = "<<LOCAL_API_KEY>>";
```

This mode sends the key directly from browser code to NPS. The key is therefore visible in JavaScript, browser developer tools, and network requests. Use it only for local testing and only with a key that is acceptable to expose.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript type checking |
