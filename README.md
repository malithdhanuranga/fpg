# FPG (FlowPoint Global Pvt Ltd) — Interactive Site & MySQL CMS

Interactive full-viewport radial-dial web application for **FPG (FlowPoint Global Pvt Ltd)** built with **React + Vite + TypeScript** on the frontend and a **Node.js + Express + MySQL** CMS backend.

## Project Structure

- `frontend/` — React + Vite + TypeScript interactive radial-dial landing page (`/`) and CMS Admin Portal (`/admin`).
- `backend/` — Node.js + Express + MySQL REST API (`/api/content`, `/api/auth`, `/api/admin/*`) and idempotent DB initializer.

## Quick Start

### 1. Configure MySQL & Environment

Copy `backend/.env.example` to `backend/.env` and fill in your MySQL credentials and admin password:

```env
PORT=4000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=fpg_cms
JWT_SECRET=your-long-random-secret
ADMIN_EMAIL=admin@flowpointglobal.com
ADMIN_PASSWORD=ChangeMe123!
```

### 2. Initialize & Seed MySQL Database

```powershell
npm run db:init
```

This creates the `fpg_cms` database (if needed), creates the normalized tables (`site_settings`, `slices`, `slice_items`, `nav_links`, `admin_users`), and seeds the 7 FPG distribution pillars and admin login without overwriting existing edits.

### 3. Run in Development

In two terminals:

```powershell
# Terminal 1 — CMS Backend API (http://localhost:4000)
npm run dev:backend

# Terminal 2 — React + Vite Frontend (http://localhost:5173)
npm run dev:frontend
```

- **Live site:** `http://localhost:5173/`
- **CMS Admin Portal:** `http://localhost:5173/admin`

### 4. Production Build (Single Node.js Server / cPanel Ready)

```powershell
npm run build
npm start
```

Express serves both `/api/*` and the built `frontend/dist` bundle on `PORT` (default `4000`).
