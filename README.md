# AutoFlow — Automation Dashboard

A frontend-only, premium SaaS-style automation dashboard for students and professionals.
No backend, no database, no API keys, no authentication service — everything runs and
persists entirely in your browser via `localStorage`.

## Stack

- React 19 + Vite + TypeScript
- Tailwind CSS
- React Router (HashRouter — works from any static host, no server config needed)
- Lucide React icons
- `localStorage` for all persistence
- Vitest + React Testing Library for unit, integration and UI tests

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview   # serves the production build locally
```

The production build is a fully static site (`dist/`) — deploy it to any static host
(Netlify, Vercel, GitHub Pages, S3, etc.) with zero configuration.

## Using the app

1. **Sign in** — Demo Mode: any email/password combination works, nothing is validated
   or sent anywhere.
2. **Choose a role** — Student or Professional (saved locally, changeable later in Settings).
3. **Connect apps** — Gmail, Google Calendar, Telegram, WhatsApp are all *simulated*
   connections for demo purposes. No real OAuth or API calls are made.
4. **Dashboard** — overview stats, recent emails, upcoming meetings, active automations,
   quick actions, and a productivity summary.

From the sidebar you can reach:

- **Inbox** — search, filter by category, sort, mark important/spam, archive, delete,
  open full email detail.
- **Calendar** — a weekly view with add/edit/delete events (title, date, time range, category).
- **Automations** — build IF → THEN rules (sender/subject/category/keyword conditions;
  mark important/spam, move category, archive, or create a task as actions). Includes a
  "Run All Automations" button that applies every enabled rule against the demo inbox.
- **Focus Mode** — start a timed focus session, see a live countdown, and a history of
  past sessions. Notifications are shown as muted while a session is active.
- **Tasks** — add/complete/delete tasks with priority and due date, filter active vs completed.
- **Activity** — a running log of everything automations, focus sessions, and calendar
  actions have done, with a "Clear Activity" option.
- **Settings** — profile, role, connected apps, notification preferences, theme toggle,
  reset demo data, and logout.

All demo data (emails, events, automations, tasks) is seeded once on first load and then
lives entirely in `localStorage` under keys prefixed `autoflow:`. Use **Settings → Reset
Demo Data** to wipe everything and start fresh.

## Testing

Tests use **Vitest** (Jest-compatible API) with **React Testing Library** and `jsdom`.

```bash
npm test            # watch mode
npm run test:run    # run once (CI)
npm run coverage    # run once with a coverage report
```

| Type | File | What it checks |
|---|---|---|
| Unit | `src/lib/automationEngine.test.ts` | IF → THEN rule matching and actions |
| Unit | `src/lib/storage.test.ts` | localStorage helpers, corrupted data fallback |
| UI | `src/components/Common.test.tsx` | Card, Badge, EmptyState, PageLoader |
| UI | `src/pages/Login.test.tsx` | Sign-in form and navigation to role selection |
| Integration | `src/pages/Tasks.test.tsx` | Adding/completing tasks through page + Context + storage |
| Integration | `src/App.test.tsx` | Lazy-loaded routes and logged-in redirect |

The Login test caught a real bug: after signing in, the user was sent straight to the
Dashboard and skipped role selection. This is now fixed.

## Performance

- **Code splitting / lazy loading:** every page is loaded with `React.lazy()` inside
  `<Suspense>`, so Vite builds a separate chunk per page and the initial bundle is smaller.
  The layout keeps its own `Suspense` boundary so the sidebar stays visible while a page loads.
- **Memoization:** `AppContext` wraps every action in `useCallback` and the context value
  in `useMemo`, so consumers don't re-render unless the state they use changes. Pages use
  `useMemo` for filtered/sorted lists (e.g. Tasks, Inbox).
- **Pure logic outside components:** the automation rule engine lives in
  `src/lib/automationEngine.ts`, which keeps components lean and makes it unit-testable.

## Environment variables

Copy `.env.example` to `.env` (or `.env.local`). Only variables prefixed with `VITE_` are
exposed to the browser and read with `import.meta.env`.

| Variable | Default | Used for |
|---|---|---|
| `VITE_APP_NAME` | `AutoFlow` | Fallback title in the top bar |

## Deployment (Vercel / Netlify)

The app uses `HashRouter`, so it needs no rewrite rules on a static host.

- **Build command:** `npm run build`
- **Output directory:** `dist`
- Add any `VITE_*` variables in the host's Environment Variables settings.

## Folder structure

```
autoflow/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
├── vite.config.ts
├── public/
│   └── favicon.svg
└── src/
    ├── main.tsx              # React entrypoint
    ├── App.tsx                # Router setup
    ├── index.css              # Tailwind base + global styles
    ├── types/
    │   └── index.ts           # Shared TypeScript interfaces
    ├── lib/
    │   ├── automationEngine.ts # Pure IF → THEN rule logic
    │   ├── storage.ts         # Centralized localStorage helpers
    │   └── seed.ts            # Demo data generators
    ├── test/
    │   └── setup.ts           # Vitest + jest-dom setup
    ├── store/
    │   └── AppContext.tsx     # Global app state (React Context) + all actions
    ├── components/
    │   ├── DashboardLayout.tsx
    │   ├── Sidebar.tsx
    │   ├── Topbar.tsx
    │   ├── MobileNav.tsx
    │   ├── Toaster.tsx
    │   ├── ConfirmDialog.tsx
    │   └── Common.tsx         # Card, Badge, EmptyState, Spinner helpers
    └── pages/
        ├── Login.tsx
        ├── RoleSelect.tsx
        ├── ConnectApps.tsx
        ├── Dashboard.tsx
        ├── Inbox.tsx
        ├── Calendar.tsx
        ├── Automations.tsx
        ├── Focus.tsx
        ├── Tasks.tsx
        ├── ActivityPage.tsx
        └── Settings.tsx
```

## Notes

- All "connections" (Gmail, Calendar, Telegram, WhatsApp) are simulated UI state only —
  no real API/OAuth integration is attempted anywhere in the codebase.
- Verified: `npm install` and `npm run dev` work immediately; `npm run build`
  (`tsc -b && vite build`) completes with zero TypeScript or build errors.
