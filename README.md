# 🏨 Grand Hotel — Premium Management System

A full-stack hotel management platform with a public guest website, a guest
portal, a staff dashboard, and an admin panel — powered by a REST API backed
by MongoDB.

[![React](https://img.shields.io/badge/React-18.3-blue?logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![Express](https://img.shields.io/badge/Express-4.21-000000?logo=express)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb)](https://www.mongodb.com/)

## 🗂️ Repository Layout

| Directory      | Description                                                        | Dev port |
| -------------- | ------------------------------------------------------------------ | -------- |
| `FRONTEND/`    | Public hotel website + guest portal + staff dashboard (React/Vite) | `8080`   |
| `adminpanal/`  | Admin dashboard for managing rooms, bookings, gallery, stats       | `5173`   |
| `backend/`     | Express + MongoDB REST API                                         | `5000`   |

## ✨ Key Features

- **💎 Premium UI/UX**: Elegant design using Radix UI, shadcn/ui, Tailwind CSS, and Framer Motion.
- **🚀 Ultra-Fast Performance**: Vite-powered builds with optimized production bundles.
- **📱 Fully Responsive**: Optimized for desktop, tablet, and mobile.
- **🔐 Role-Based Access**: JWT authentication with `guest`, `staff`, and `admin` roles.
- **🏨 Guest Portal**: Room booking management, room service ordering, amenity
  bookings, concierge chat, local guide, and a consolidated billing invoice.
- **�️ Room Service**: Guests order from a gourmet menu; orders are tracked
  (`pending` / `delivered`) and rolled into billing.
- **💆 Amenities**: Book spa treatments, cabanas, tennis courts, and fitness sessions.
- **� Concierge Chat**: Persistent messaging with automated concierge replies.
- **🧾 Billing**: Aggregated invoice across stays, room service, and amenities
  with 10% service tax.
- **📊 Admin Panel**: Manage rooms, bookings, gallery, testimonials, and stats.

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, Framer Motion, Swiper
- **Admin Panel**: React 19, TypeScript, Vite, Tailwind CSS
- **Backend**: Node.js, Express, TypeScript, Mongoose, JWT, bcryptjs
- **Database**: MongoDB (Atlas or local)
- **Deployment**: Vercel (frontend static build)

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- npm (or bun)
- A MongoDB database (Atlas connection string or local `mongod`)

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env   # or create .env manually
npm run dev            # ts-node-dev on http://localhost:5000
```

`backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/?appName=Cluster0
JWT_SECRET=your-secret-key
```

Seed the database with demo data:

```bash
npm run seed
```

### 2. Frontend (guest site + portals)

```bash
cd FRONTEND
npm install
npm run dev            # http://localhost:8080
```

The API base URL is hardcoded to `http://localhost:5000/api` in
`FRONTEND/src/lib/api.ts`.

### 3. Admin Panel

```bash
cd adminpanal
npm install
npm run dev            # http://localhost:5173
```

## 🔌 API Overview

All endpoints are prefixed with `/api`.

| Resource         | Endpoints                                                        | Auth            |
| ---------------- | ---------------------------------------------------------------- | --------------- |
| Auth             | `POST /auth/register`, `POST /auth/login`, `GET /auth/me`        | mixed           |
| Rooms            | `GET /rooms`, `GET /rooms/:id`, `POST/PUT/DELETE /rooms/:id`     | admin/staff     |
| Bookings         | `POST /bookings`, `GET /bookings/my`, `GET /bookings`            | mixed           |
| Room service     | `POST /room-service`, `GET /room-service/my`                     | guest           |
| Amenities        | `POST /amenities/book`, `GET /amenities/my`                      | guest           |
| Messages         | `GET /messages`, `POST /messages`                                | guest           |
| Billing          | `GET /billing/my`                                                | guest           |
| Testimonials     | `GET /testimonials`, `POST/DELETE`                               | mixed           |
| Gallery          | `GET /gallery`, `POST/DELETE`                                    | mixed           |
| Stats            | `GET /stats`, `PUT /stats/:id`                                   | mixed           |

## 📦 Deployment

The frontend is configured for **Vercel** via `vercel.json` (static build from
`FRONTEND/`, output `dist/`). See the live deployment:
<https://grandhotle-pjah.vercel.app>

For production, host the backend separately (e.g., Render, Railway) and update
the `API_URL` constants in `FRONTEND/src/lib/api.ts` and
`adminpanal/src/lib/api.ts`, and restrict the CORS `origin` in
`backend/src/index.ts`.

## 📄 License

MIT License.

---

Developed with ❤️ for the Grand Hotel.
