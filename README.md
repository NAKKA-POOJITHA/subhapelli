# శుభ పెళ్లి — Shubha Pelli Matrimony Website

A modern, animated, accessible Indian Matrimony Website built with React, Vite, Tailwind CSS, Framer Motion, and Supabase (Auth, PostgreSQL with Realtime, Edge Functions, and Storage).

## Features

- **Telugu-First Accessibility**: Defaults to Telugu (`te`) with one-tap switching to English (`en`), large tactile buttons, high-contrast traditional Deep Maroon (`#741E32`), Cream (`#FFF8EF`), and Gold (`#C6A15B`) theme, plus Web Speech API Voice Guide (`వినండి / Voice Guide`).
- **Public Scrollable Feed (`/profiles`)**: Instagram/Facebook-style vertical scrolling feed showing newest profiles first, with **All**, **Male**, and **Female** filters, live search by name, and direct `tel:` **CALL NOW** buttons.
- **Strictly Focused Profile Cards**: Displays only Photo, Name, Age, Caste, Contact Number, and the green Call Now button.
- **Single-Code Super Admin Login (`/admin`)**: Enter one secret admin code (no email needed). Once logged in, the Supabase session is persisted in `localStorage` with automatic token refresh so you stay logged in always until you click **Logout**.
- **Private Owner Access**: Public visitors see zero admin links. Tap the brand logo **5 times** (or press `Ctrl + Shift + A`) to open `/admin`, and once logged in you will see a private **"Admin • Add Profile"** floating button visible only to you.

## Supabase Setup

1. Open your Supabase Dashboard → **SQL Editor** and run [supabase/schema.sql](supabase/schema.sql).
2. Deploy the `admin-login` Edge Function ([supabase/functions/admin-login/index.ts](supabase/functions/admin-login/index.ts)) with `--no-verify-jwt` (`verify_jwt = false`) and set your secret access code in **Edge Functions → Secrets**:
   - Secret name: `ADMIN_ACCESS_CODE`
   - Secret value: `1234` (or any private code you choose)
3. Copy `.env.example` to `.env.local` and fill in your Supabase URL & Publishable Key:
   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-publishable-or-anon-key
   VITE_ENABLE_DEMO_DATA=true
   ```
4. Run locally:
   ```bash
   npm install
   npm run dev
   ```
