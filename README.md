## 🔗 Live Demo & Repository

- 🌐 **Live Demo:** https://tool-lending-library-alpha.vercel.app/
- 💻 **GitHub Repository:** https://github.com/wsmkhan2580/tool-lending-library

# 🛠️ Tool Lending Library

A production-ready **MERN stack** application for managing a community tool lending library. Users can browse, add, edit, and remove tools available for borrowing — built with clean architecture, strong validation, security hardening, and an accessible, responsive UI.

---

## 📖 Project Overview

Tool Lending Library lets a community catalog physical tools (drills, ladders, hedge trimmers, etc.) that members are willing to lend out. Each listing captures who owns the tool, its condition, category, and how to contact the owner. The app demonstrates a complete, secure, and accessible CRUD workflow using the MERN stack, following patterns you'd expect in a real production codebase: MVC architecture on the backend, Context API + custom hooks on the frontend, centralized error handling, input sanitization on both ends, and full responsive design with Tailwind CSS.

---

## ✨ Features

- **Full CRUD** — create, read, update, and delete tool listings
- **Search & filter** — full-text search plus category filtering
- **Validation everywhere** — matching frontend and backend rules (required fields, min/max lengths, trimmed input)
- **Security hardened** — Helmet security headers, CORS allow-list, `sanitize-html` on the backend, `DOMPurify` on the frontend, mock bearer-token authorization on write routes
- **Centralized error handling** — consistent JSON error shape, correct HTTP status codes, Mongoose error normalization, MongoDB connection retry with backoff, graceful server shutdown on `SIGTERM`
- **Rich, contextual loading states** — full-page skeleton grid while the tool list loads, inline spinners with descriptive text on every button mid-action (Saving..., Deleting..., Searching...), and a top-level React error boundary that shows a recovery screen instead of a blank page on unexpected crashes
- **Layered error UI** — error banners are visually distinct for network failures vs. server/validation errors, each with a "Try Again" retry action wired to actually re-run the failed request
- **Offline detection** — a live banner appears the moment the browser loses connectivity and confirms when it's back, so failures are explained before they happen
- **Empty state** — friendly "no data found" placeholder with a direct call to action
- **Delete confirmation modal** — focus-trapped, closes on `Escape`, shows an inline retry if the delete request fails without losing the user's place
- **Toast notifications** — success/error/info variants with icons, auto-dismiss, and screen-reader announcements
- **Accessibility built-in** — semantic HTML, ARIA attributes (`aria-busy`, `aria-live`, `aria-invalid`), visible focus rings, keyboard-navigable modal, skip-to-content link
- **Fully responsive** — mobile, tablet, laptop, desktop, and large-screen layouts using only Tailwind's responsive utilities
- **Telemetry simulation** — console-logged analytics events on create, update, delete, search, and view actions
- **Scroll restoration** — smooth scroll-to-top on route change
- **Auto-focus** — first form field is focused automatically for faster data entry
- **Custom 404 page** — for unmatched routes

---

## 🧰 Tech Stack

**Backend**
- Node.js + Express.js
- MongoDB + Mongoose
- express-validator (request validation)
- sanitize-html (XSS-safe input sanitization)
- Helmet (security headers)
- Morgan (HTTP request logging)
- CORS
- dotenv

**Frontend**
- React 18 (functional components + hooks only)
- React Router v6
- Context API (global state)
- Axios (HTTP client)
- Tailwind CSS (utility-first styling)
- DOMPurify (client-side XSS sanitization)
- Vite (build tooling)

---

## 📁 Folder Structure

```
tool-lending-library/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── controllers/
│   │   └── toolController.js
│   ├── models/
│   │   └── Tool.js
│   ├── routes/
│   │   └── toolRoutes.js
│   └── utils/
│       └── sanitizer.js
│
└── frontend/
    ├── package.json
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── .env.example
    ├── public/
    │   └── robots.txt
    └── src/
        ├── index.js
        ├── App.js
        ├── api/
        │   └── axios.js
        ├── contexts/
        │   └── ToolContext.js
        ├── hooks/
        │   └── useTools.js
        ├── components/
        │   ├── Navbar.jsx
        │   ├── ToolCard.jsx
        │   ├── ToolForm.jsx
        │   ├── DeleteModal.jsx
        │   ├── EmptyState.jsx
        │   ├── Loader.jsx
        │   ├── ErrorMessage.jsx
        │   └── Toast.jsx
        ├── pages/
        │   ├── Home.jsx
        │   ├── AddTool.jsx
        │   ├── EditTool.jsx
        │   └── NotFound.jsx
        └── styles/
            └── index.css
```

---

## ⚙️ Installation

### Prerequisites
- Node.js 18+
- npm
- A MongoDB instance (local or [MongoDB Atlas](https://www.mongodb.com/atlas))

### Clone & Install

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

---

## 🔑 Environment Variables

### Backend (`backend/.env`)

Copy `backend/.env.example` to `backend/.env` and fill in your values:

| Variable          | Description                                              | Example                                                      |
|-------------------|------------------------------------------------------------|---------------------------------------------------------------|
| `PORT`            | Port the Express server listens on                        | `5000`                                                         |
| `NODE_ENV`        | Environment mode                                           | `development` or `production`                                 |
| `MONGO_URI`       | MongoDB connection string                                  | `mongodb+srv://user:pass@cluster0.mongodb.net/tool-lending-library` |
| `CLIENT_URL`      | Comma-separated allowed CORS origins                       | `http://localhost:5173`                                        |
| `MOCK_AUTH_TOKEN` | Static bearer token required for create/update/delete      | `lending-library-secret-token`                                 |

### Frontend (`frontend/.env`)

Copy `frontend/.env.example` to `frontend/.env`:

| Variable                | Description                                    | Example                                |
|--------------------------|-------------------------------------------------|-----------------------------------------|
| `VITE_API_BASE_URL`      | Base URL of the backend API                     | `http://localhost:5000/api`             |
| `VITE_MOCK_AUTH_TOKEN`   | Must match the backend's `MOCK_AUTH_TOKEN`      | `lending-library-secret-token`          |

---

## ▶️ Running Locally

**1. Start MongoDB** (if running locally) or ensure your Atlas cluster is reachable.

**2. Start the backend:**
```bash
cd backend
npm run dev
# Server runs on http://localhost:5000
```

**3. Start the frontend:**
```bash
cd frontend
npm run dev
# App runs on http://localhost:5173
```

**4. Open** `http://localhost:5173` in your browser.

---

## 📡 API Documentation

Base URL: `http://localhost:5000/api`

### Health Check
```
GET /api/health
```
Returns API status and timestamp.

### Get All Tools
```
GET /api/tools
```
**Query params (optional):** `search`, `category`, `availability` (`true`/`false`)

**Response `200`:**
```json
{
  "success": true,
  "count": 2,
  "data": [ { "_id": "...", "name": "Cordless Drill", "...": "..." } ]
}
```

### Get Single Tool
```
GET /api/tools/:id
```
**Response `200`** on success, **`404`** if not found, **`400`** for an invalid ID.

### Create Tool 🔒
```
POST /api/tools
Authorization: Bearer <MOCK_AUTH_TOKEN>
Content-Type: application/json
```
**Body:**
```json
{
  "name": "Cordless Drill",
  "category": "Power Tools",
  "description": "18V drill with two batteries and a charging dock.",
  "condition": "Good",
  "availability": true,
  "ownerName": "Jamie Rivera",
  "contact": "jamie@example.com"
}
```
**Response `201`** on success, **`400`** for validation errors, **`401`/`403`** for missing/invalid auth.

### Update Tool 🔒
```
PUT /api/tools/:id
Authorization: Bearer <MOCK_AUTH_TOKEN>
```
Same body shape as create. **Response `200`**, **`404`** if not found.

### Delete Tool 🔒
```
DELETE /api/tools/:id
Authorization: Bearer <MOCK_AUTH_TOKEN>
```
**Response `200`** on success, **`404`** if not found.

### Standard Error Shape
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [ { "field": "name", "message": "Tool name is required" } ]
}
```

---

## 🚀 Deployment Guide

### 1. MongoDB Atlas
1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. Create a database user and note the username/password.
3. Add your deployment's IP (or `0.0.0.0/0` for simplicity) to the Network Access list.
4. Copy the connection string and replace `<password>` and the database name (`tool-lending-library`).

### 2. Backend on Render
1. Push the `backend/` folder to a GitHub repository.
2. On [Render](https://render.com), create a **New Web Service** from that repo.
3. **Build Command:** `npm install`
4. **Start Command:** `npm start`
5. Add environment variables in the Render dashboard: `MONGO_URI`, `CLIENT_URL` (your deployed frontend URL), `MOCK_AUTH_TOKEN`, `NODE_ENV=production`.
6. Deploy. Note the resulting URL, e.g. `https://tool-lending-library-api.onrender.com`.

### 3. Frontend on Vercel
1. Push the `frontend/` folder to a GitHub repository.
2. On [Vercel](https://vercel.com), import the repo as a new project.
3. **Framework Preset:** Vite
4. **Build Command:** `npm run build`
5. **Output Directory:** `dist`
6. Add environment variables: `VITE_API_BASE_URL=https://tool-lending-library-api.onrender.com/api`, `VITE_MOCK_AUTH_TOKEN` (matching the backend).
7. Deploy. Update the backend's `CLIENT_URL` to match your new Vercel domain, then redeploy the backend so CORS allows it.

---

## 📸 Screenshots

> _Add screenshots here after running the app locally._

- `docs/screenshots/home.png` — Home page with tool grid
- `docs/screenshots/add-tool.png` — Add Tool form
- `docs/screenshots/edit-tool.png` — Edit Tool form
- `docs/screenshots/delete-modal.png` — Delete confirmation modal
- `docs/screenshots/mobile.png` — Mobile responsive view

---

## 🔮 Future Improvements

- Real authentication (JWT + refresh tokens, user accounts, ownership checks)
- Image uploads for tool photos
- Borrowing workflow (request, approve, return, due dates)
- Pagination / infinite scroll for large tool catalogs
- Unit and integration tests (Jest + React Testing Library, Supertest)
- Rate limiting on write endpoints
- Admin dashboard for moderation

---

## 📄 License

Released under the [MIT License](https://opensource.org/licenses/MIT). Free to use, modify, and distribute for personal or commercial projects.
