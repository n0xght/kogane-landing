# DESIGN.md — Kogane Store Landing Page

## Concept Card
- **Idea:** Langit siang kampus yang lapang: maskot Kogane mengantar pengguna melewati alur verifikasi mahasiswa tanpa panik, lengkap dengan papan rekap status ala GitHub commits.
- **Metaphor:** Angin siang di padang rumput & papan informasi stasiun/kampus (tenang, terang, ramah, jujur).
- **Signature Move:** Papan aktivitas kotak-kotak gaya GitHub (`success` hijau, `failed` merah, `pending` abu-abu netral) berpadu balon dialog maskot santai ala komik lokal.
- **Emotion:** Lega dan akrab dalam 3 detik ("oh, alurnya jelas, nggak ribet, dan transparan").
- **Motion Verb:** Drift & settle like a daytime breeze (mengambang lembut, berhenti cepat saat hover/tap, total statis pada `prefers-reduced-motion`).
- **Screenshot Frame:** Kanopi langit biru `#7AC0E8 -> #CDE8F6`, bukit hijau, dan maskot putih `mascot.png` sebelah kiri headline ramah + CTA hijau padang `#2F7D4E`.

## Design Tokens
- **Sky Top:** `#7AC0E8`
- **Sky Horizon:** `#CDE8F6`
- **Cloud Ground:** `#F9FCFE`
- **Mist Surface:** `#ECF4F8`
- **Meadow Tint:** `#E7F3EA`
- **Charcoal Ink:** `#17222B`
- **Muted Slate Ink:** `#475B6B`
- **Meadow Accent (Primary CTA):** `#2F7D4E` (Hover: `#23633D`)
- **Sky Accent (Links):** `#1E6FA8`
- **Activity Grid Statuses:**
  - `success`: `#2E8B57`
  - `failed`: `#D64545`
  - `pending`: `#9AA8B4`
  - `idle`: `#E5EEF4`

## Typography
- Display: `Bricolage Grotesque Variable`
- Body: `Plus Jakarta Sans Variable`
- Mono (commands & tabular numerals): `JetBrains Mono Variable`

## Responsive & Mobile-First Rules
- Base layout designed natively for `390px` viewport (44px+ tap targets, horizontal scroll container inside ActivityGrid with clear right-most "Hari ini" edge, stacked reading cadence, zero viewport overflow).
- Progressive enhancement at `>= 720px` (tablet split panels) and `>= 1080px` (desktop wide canopy fold + 2-column command/status board).
