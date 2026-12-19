# Grand Hotel — Frontend

Public hotel website, guest portal, and staff dashboard for the Grand Hotel
Management System.

Built with React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui (Radix UI),
Framer Motion, and Swiper.

## Getting Started

```bash
npm install
npm run dev      # http://localhost:8080
```

The dev server runs on **port 8080** (configured in `vite.config.ts`).

## Scripts

| Command              | Description                  |
| -------------------- | ---------------------------- |
| `npm run dev`        | Start the Vite dev server    |
| `npm run build`      | Production build to `dist/`  |
| `npm run build:dev`  | Development-mode build       |
| `npm run lint`       | Run ESLint                   |
| `npm run preview`    | Preview the production build |

## Pages (`src/pages/`)

| Route               | Page             | Description                                   |
| ------------------- | ---------------- | --------------------------------------------- |
| `/`                 | `Index`          | Public landing page (hero, rooms, gallery…)   |
| `/auth`             | `Auth`           | Login / register                              |
| `/guest-portal`     | `GuestPortal`    | Guest dashboard: bookings, room service,      |
|                    |                  | amenities, concierge chat, billing, guide     |
| `/staff-dashboard`  | `StaffDashboard` | Staff metrics and booking management          |

## API Client

`src/lib/api.ts` wraps all backend calls. The base URL is hardcoded to
`http://localhost:5000/api` — update it for production deployments. Auth
tokens are stored in `localStorage` under `grandhotel_token`.

## Environment

`FRONTEND/.env` currently holds Supabase credentials used by
`src/integrations/supabase/` (legacy auth path). The primary data layer is the
Express backend described above.
