# Viology Music Course — Website & Portal (Next.js + Supabase)

Website resmi **Viology Music Course** (*Good music shapes hearts & minds*) dibangun dengan **Next.js (App Router)** + **Supabase** untuk autentikasi & multi-role portal (**Super Admin**, **Admin**, **Student / Parent**).

## Menjalankan di lokal
```bash
npm install
npm run dev
```
Buka `http://localhost:3000`.

## Menghubungkan Supabase
1. Buat project baru di [Supabase](https://supabase.com).
2. Buka **SQL Editor**, lalu jalankan isi file `supabase/schema.sql`.
3. Salin `.env.example` menjadi `.env.local`, lalu isi `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` dari **Project Settings → API**.
4. Buat user pertama di **Authentication → Users**, lalu ubah kolom `role` di tabel `profiles` menjadi `super_admin` atau `admin` sesuai kebutuhan.

## Struktur folder
```
public/assets/img/       Logo & foto (logo.png, director.jpg)
src/app/                 17 halaman publik + /login + /portal (super-admin, admin, student)
src/components/          SiteShell (header, mobile menu, footer, splash), WhatsAppForm, PortalShell
src/lib/site.ts          Konfigurasi data sekolah (nama, WA, email, IG, alamat, maps)
src/lib/supabase/        Helper Supabase client & server
src/middleware.ts        Proteksi rute /portal
supabase/schema.sql      Schema database awal (tabel profiles + role + RLS)
```

## Deploy
Push ke GitHub, lalu hubungkan repo ke **Vercel**, **Netlify**, atau **Cloudflare Pages**, dan tambahkan environment variables `NEXT_PUBLIC_SUPABASE_URL` & `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
