# Kogane Store — Landing Page

Landing page statis (Astro) untuk **Kogane Store** — layanan bantu verifikasi status mahasiswa untuk Google One AI Student (`https://t.me/kogane_verifier_bot`).

- **Cloudflare Pages URL:** `https://kogane-landing.pages.dev/` (custom domain: `kogane.env.pm`)

## Pengembangan Lokal

```bash
npm install
npm run dev
```

## Sinkronisasi Status Real-Time (Hybrid Edge KV)

1. Cloudflare Pages Function (`/functions/api/activity.ts`) membaca dan menulis snapshot anonim (`updatedAt`, `maxSlots`, `summary`, `attempts`) di Cloudflare KV (`ACTIVITY_KV`).
2. Saat Worker bot mengeluarkan hasil terminal (`success`, `failed`, atau `refunded`), Worker mengirim snapshot terbaru ke `POST /api/activity` (terautentikasi `ACTIVITY_SYNC_TOKEN`).
3. Halaman website tetap 100% statis dari `src/data/activity.json` dan melakukan hidrasi ringan ke `/api/activity` tanpa memanggil Worker atau database bot.
4. `.github/workflows/sync-daily.yml` menyinkronkan snapshot harian dari Edge KV ke `src/data/activity.json` agar repository dan static fallback tetap mutakhir.
