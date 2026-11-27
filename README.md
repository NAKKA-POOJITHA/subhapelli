# శుభ పెళ్లి — Shubha Pelli Matrimony Website

A modern, animated, accessible Indian Matrimony Website built with React, Vite, Tailwind CSS, Framer Motion, and Supabase (Auth, PostgreSQL with Realtime, and Storage).

## Features

- **Telugu-First Accessibility**: Defaults to Telugu (`te`) with one-tap switching to English (`en`), large tactile buttons, high-contrast traditional Deep Maroon (`#741E32`), Cream (`#FFF8EF`), and Gold (`#C6A15B`) theme, plus Web Speech API Voice Guide (`వినండి / Voice Guide`).
- **Public Scrollable Feed (`/profiles`)**: Instagram/Facebook-style vertical scrolling feed showing newest profiles first, with **All**, **Male**, and **Female** filters, live search by name, and direct `tel:` **CALL NOW** buttons.
- **Strictly Focused Profile Cards**: Displays only Photo, Name, Age, Caste, Contact Number, and the green Call Now button.
- **Secure Super Admin Dashboard (`/admin`)**: Protected by Supabase Auth + Row-Level Security (`public.admins` table). Includes animated counters, Add Profile (photo upload), Edit Profile (photo replacement), and Delete Profile (confirmation modal).
- **Private Owner Access**: Public visitors see zero admin links. You can open `/admin` directly, tap the brand logo **5 times** (or press `Ctrl + Shift + A`), and once logged in you will see a private **"Admin • Add Profile"** floating button visible only to you.
- **Demo Data Separation**: Sample profiles in `src/data/demoProfiles.ts` are strictly flagged (`isDemo: true`) and never mixed into Supabase `profiles`.

## Supabase Setup

1. Open your Supabase Dashboard → **SQL Editor** and run the contents of [supabase/schema.sql](supabase/schema.sql).
   - This creates `public.admins`, `public.profiles`, the `profile-photos` storage bucket, Realtime updates, and Row-Level Security policies.
2. In **Authentication → Users**, click **Add user** to create your Super Admin email/password account and copy its **User UID**.
3. Run this in **SQL Editor** to grant yourself Super Admin access:
   ```sql
   insert into public.admins (user_id) values ('YOUR_USER_UID_HERE');
   ```
4. Copy `.env.example` to `.env.local` and fill in your Supabase URL & Anon Key (from **Project Settings → API**):
   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   VITE_ENABLE_DEMO_DATA=false
   ```
5. Run locally:
   ```bash
   npm install
   npm run dev
   ```
