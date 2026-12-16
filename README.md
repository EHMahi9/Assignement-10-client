# KrishiHaat — Client Web App

**Farm-to-Home Harvest Pre-Order Platform** (Assignment-10_CAT_0008).

## Purpose
KrishiHaat enables buyers to pre-order upcoming seasonal harvests directly from verified Bangladeshi farmer groups and pay securely online with SSLCommerz.

## Live URLs
- **Client Live URL:** `https://krishihaat.vercel.app` *(update after Vercel deploy)*
- **Server Live URL:** `https://assignement-10-server.onrender.com` *(update after Render deploy)*

## Test Credentials
- **Admin:** `admin@krishihaat.com` / `Admin123`
- **Verified Operator:** `barind@krishihaat.com` / `Operator123`
- **Buyer (User):** `mahi@krishihaat.com` / `Buyer123`

## Key Features
- Next.js App Router + Tailwind CSS + shadcn/ui + Framer Motion animations
- BetterAuth email/password & Google authentication with 64-district selector and role-protected dashboards (`/dashboard/user`, `/dashboard/operator`, `/dashboard/admin`, `/dashboard/profile`)
- URL-synced server-side search, category/district filters, sorting, and pagination (`/batches`)
- Batch details & live pre-order calculator with SSLCommerz checkout (`/batches/[id]`, `/payment/{success,fail,cancel}`)
- **AI Harvest Assistant**: Floating buyer chat assistant & Operator AI batch description generator powered by Google Gemini via the backend

## NPM Packages Used
- `next`, `react`, `react-dom`, `better-auth`, `framer-motion`, `lucide-react`, `recharts`, `sonner`, `class-variance-authority`, `tailwindcss`

## Local Setup
```bash
cp .env.example .env.local
npm install --legacy-peer-deps
npm run dev
```
