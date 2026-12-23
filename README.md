# Kogane Store — Landing Page

Landing page statis (Astro) untuk **Kogane Store** — panduan non-teknis layanan verifikasi status mahasiswa Google One AI Student (`https://t.me/kogane_verifier_bot`).

- **Live URL:** `https://n0xght.github.io/kogane-landing/`

## Pengembangan Lokal

```bash
npm install
npm run dev
```

## Build & Deploy

Setiap push ke branch `main` otomatis menjalankan `.github/workflows/deploy.yml` dan menerbitkan folder statis `dist/` ke GitHub Pages.

## Update Data Papan Aktivitas Bot

Data status bot bersifat anonim dan disimpan secara statis di `src/data/activity.json` (tanpa alamat server internal atau data pengguna). Untuk memperbarui snapshot sebelum push, jalankan `npm run sync:landing` dari repositori bot.
