# Grand Hotel — Backend API

Express + MongoDB REST API for the Grand Hotel Management System.

## Stack

- Node.js + Express 4
- TypeScript (compiled with `tsc`, dev via `ts-node-dev`)
- Mongoose (MongoDB)
- JWT authentication (`jsonwebtoken` + `bcryptjs`)

## Getting Started

```bash
npm install
cp .env.example .env   # fill in MONGO_URI and JWT_SECRET
npm run dev            # http://localhost:5000
```

## Scripts

| Command        | Description                              |
| -------------- | ---------------------------------------- |
| `npm run dev`  | Dev server with auto-reload (port 5000)  |
| `npm run build`| Compile TypeScript to `dist/`            |
| `npm start`    | Run the compiled build                    |
| `npm run seed` | Seed the database with demo data          |

## Environment Variables

See `.env.example`:

- `PORT` — server port (default `5000`)
- `MONGO_URI` — MongoDB connection string (Atlas `mongodb+srv://` or local)
- `JWT_SECRET` — secret for signing auth tokens

## API Routes

All routes are mounted under `/api` (see `src/index.ts`):

| Mount            | Router          | Description                                  |
| ---------------- | --------------- | -------------------------------------------- |
| `/auth`          | `auth.ts`       | Register, login, profile, role lookup        |
| `/rooms`         | `rooms.ts`      | CRUD rooms (writes restricted to admin/staff)|
| `/bookings`      | `bookings.ts`   | Create/view bookings; staff see all          |
| `/room-service`  | `roomService.ts`| Guest room service orders                    |
| `/amenities`     | `amenities.ts`  | Guest amenity bookings                       |
| `/messages`      | `messages.ts`   | Concierge chat with automated replies        |
| `/billing`       | `billing.ts`    | Aggregated invoice (rooms + services + tax)  |
| `/testimonials`  | `testimonials.ts`| Guest testimonials                           |
| `/gallery`       | `gallery.ts`    | Gallery items                                |
| `/stats`         | `stats.ts`      | Public site statistics                       |

### Auth model

- `authenticate` middleware (`src/middleware/auth.ts`) verifies the
  `Authorization: Bearer <jwt>` header.
- `requireRole(["admin", "staff"])` guards write/admin endpoints.
- Roles: `guest`, `staff`, `admin`.

### Models (`src/models/`)

`User`, `Room`, `Booking`, `RoomServiceOrder`, `AmenityBooking`, `Message`,
`Testimonial`, `GalleryItem`, `Stat`.
