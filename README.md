# TribalCrafts (Frontend-only)

A React + Vite demo app showcasing a role-based marketplace for tribal handicrafts.

## Features (mapped to your rubric)
- **Component Design & Structure (10):** Reusable components (`ProductCard`, `Filters`) and clear folder structure.
- **React Hooks (10):** Uses `useState`, `useEffect`, `useContext`, and custom hooks `useLocalStorage`, `useDebounce`.
- **State Management (10):** Context API for Auth, Data, Cart with local persistence.
- **Routing & Navigation (10):** React Router v6 with protected routes and a responsive navbar.
- **API Integration (10):** Fetches mock JSON from `/public/mock/products.json`, includes loading & error handling.
- **Data Persistence (10):** Local Storage for cart, role, and products (edits persist across sessions).
- **UI/UX Design (10):** Earthy palette, responsive grid, accessible labels and alt text.
- **Git & Deployment (10):** Vite project ready for Git; deploy on Netlify/Vercel (see below).
- **Advanced (10):** Role switcher, protected routes, featured/pending/hidden toggles, mock promotions, debounce search.

## Quick Start
```bash
# 1) Extract the zip
cd TribalCrafts

# 2) Install dependencies (requires Node.js 18+)
npm install

# 3) Run
npm run dev
# Open the URL shown (usually http://localhost:5173)
```

## Roles
- Switch roles from the header (Customer, Artisan, Admin, Cultural Consultant).
- Protected pages:
  - `/artisan` (Artisan/Admin)
  - `/admin` (Admin)
  - `/review` (Consultant/Admin)

## Mock Data
- Located at `public/mock/products.json` and inline SVG images under `public/mock/images`.
- Artisan creates/edits/deletes listings stored in Local Storage (`tc_products`).

## Deploy
- **Netlify**: New site from Git -> build command `npm run build`, publish dir `dist`.
- **Vercel**: Import repo -> framework `Vite` -> build `npm run build`.
- **GitHub Pages**: Use a static server or gh-pages with a SPA fallback (optional).

## Notes
- This is a **frontend-only** demo: no backend or real payments.
- Images are placeholder SVGs generated locally for portability.
