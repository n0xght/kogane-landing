export const SITE = {
  name: 'Kogane Store',
  metaTitle: 'Kogane Store — Verifikasi Google AI Student (ID)',
  tagline:
    'Verifikasi mahasiswa Google AI Plus & AI Pro (ID) via @kogane_verifier_bot. Pokok Rp 33.000, garansi 24 jam (Verifikasi Ulang 33% atau Refund).',
  ogImageAlt:
    'Kogane Store — Verifikasi Google AI Plus & AI Pro via @kogane_verifier_bot, pokok Rp 33.000 dengan garansi 24 jam.',
  url: 'https://kogane.env.pm',
  botUrl: 'https://t.me/kogane_verifier_bot',
  botHandle: '@kogane_verifier_bot',
  navLinks: [
    { label: 'Cara pesan', href: '/#cara-pesan' },
    { label: 'Status', href: '/#status-bot' },
    { label: 'Perintah', href: '/#panduan-bot' },
    { label: 'Aturan', href: '/#aturan-refund' },
    { label: 'FAQ', href: '/#faq' },
  ],
  hero: {
    title: 'Beresin Google AI Student, tanpa drama.',
    lead: 'Bantu verifikasi mahasiswa untuk paket AI Plus / AI Pro langsung lewat bot Telegram.',
    primaryCta: 'Pesan sekarang',
    secondaryCta: 'Lihat caranya',
    meta: 'Pokok Rp 33.000 + kode unik QRIS. Gagal? Verifikasi ulang 33% atau refund 24 jam.',
    receiptTitle: '@kogane_verifier_bot',
    rows: [
      { key: 'Layanan', val: 'AI Plus / AI Pro', mono: false },
      { key: 'Estimasi', val: '30 menit ~ 2 hari', mono: true },
      { key: 'Garansi', val: 'Refund / Retry 24 jam', mono: false },
      { key: 'Tarif pokok', val: 'Rp 33.000', mono: true },
    ],
  },
  stepsSection: {
    title: '6 langkah singkat',
    desc: 'Tunggu review Admin sebelum isi form, lalu fokus di langkah 02 dan 03.',
    steps: [
      {
        title: 'Tekan Generate & tunggu review',
        body: 'Tekan tombol Generate di bot lalu tunggu persetujuan Admin sebelum mengisi form.',
      },
      {
        title: 'Buka promo, matiin VPN',
        body: 'Buka one.google.com/ai-student di jaringan biasa, pilih AI Plus / AI Pro.',
        badge: 'Tanpa VPN/proxy',
      },
      {
        title: 'Samain email Gmail login',
        body: 'Isi form sesuai data bot; kolom Email wajib memakai Gmail akun Google yang sedang login.',
        badge: 'Wajib Gmail klaim',
      },
      {
        title: 'Kirim URL SheerID',
        body: 'Klik Finish Verifying di email pada jaringan sama, salin URL (?verificationId=…).',
      },
      {
        title: 'Bayar QRIS',
        body: 'Transfer Rp 33.000 + kode unik, tekan Saya Sudah Bayar (maks 3x).',
      },
      {
        title: 'Pantau lewat tombol bot',
        body: 'Estimasi 30 menit ~ 2 hari. Gagal < 24 jam? Pilih Verifikasi Ulang (33%, instan) atau Refund (jeda 48 jam).',
      },
    ],
  },
  statusSection: {
    title: 'Status antrean',
  },
  commandsSection: {
    title: 'Menu & status antrean',
    desc: 'Gunakan tombol inline di bot atau salin perintah berikut di Telegram.',
    commands: [
      { cmd: '/generate', desc: 'Ajukan data mahasiswa baru' },
      { cmd: '/status', desc: 'Pantau status antrean & durasi' },
      { cmd: '/check', desc: 'Cek hasil review SheerID' },
      { cmd: '/refund', desc: 'Refund pokok 24 jam (jeda 48 jam)' },
      { cmd: '/cancel', desc: 'Batalkan antrean belum bayar' },
      { cmd: '/panduan', desc: 'Panduan langkah demi langkah' },
      { cmd: '/syarat', desc: 'Ketentuan layanan & garansi' },
    ],
    statuses: [
      { code: 'pending_admin', desc: 'Review data oleh Admin' },
      { code: 'queued', desc: 'Dalam antrean / review SheerID' },
      { code: 'awaiting_payment', desc: 'Menunggu pembayaran QRIS' },
      { code: 'paid', desc: 'Dana masuk, diproses' },
      { code: 'success', desc: 'Lolos, klaim promo mandiri' },
      { code: 'failed', desc: 'Gagal, bisa Verifikasi Ulang / Refund 24 jam' },
      { code: 'cancelled', desc: 'Dibatalkan / kedaluwarsa' },
      { code: 'refunded', desc: 'Refund pokok selesai' },
    ],
  },
  rulesSection: {
    title: 'Aturan dan refund',
    price: 'Rp 33.000',
    desc: 'Gagal setelah bayar? Pilih Verifikasi Ulang otomatis (potong 33%) atau Refund sisa pokok dalam 24 jam.',
    cta: 'Klaim refund di bot',
    rules: [
      'Layanan hanya memverifikasi status mahasiswa (region Indonesia); klaim promo & link kedaluwarsa tanggung jawab pengguna.',
      'Browser dan jaringan biasa wajib sama sampai Finish Verifying, tanpa VPN/proxy.',
      'Maks 10 antrean aktif dan 10 order/hari; antrean unpaid kedaluwarsa dalam 2 jam dan review Admin dalam 4 jam.',
      'Konfirmasi bayar QRIS maks 3x; pembayaran lewat batas atau review konfirmasi >12 jam ditutup otomatis.',
      'Tarif transaksi baru Rp 33.000; status success bersifat final (non-refundable) dan kode unik adalah biaya bot.',
      'Order paid yang gagal <24 jam bisa memakai Verifikasi Ulang (instan tanpa jeda, potong 33% saldo per coba, maks 3x hingga Rp 0, wajib Gmail baru) atau Refund sisa pokok.',
      'Klaim refund mengaktifkan jeda pengajuan baru 48 jam dengan eskalasi +48 jam tiap refund berulang dalam 30 hari.',
    ],
  },
  faqSection: {
    title: 'FAQ',
    desc: 'Yang sering ditanyain sebelum order.',
    items: [
      {
        q: 'Kenapa gak boleh pakai VPN?',
        a: 'IP berubah bikin sistem menolak otomatis. Pakai jaringan biasa yang sama sampai selesai.',
      },
      {
        q: 'Kolom Email isi pakai apa?',
        a: 'Samain persis dengan Gmail akun Google yang dipakai klaim promo AI Plus/Pro.',
      },
      {
        q: 'Bisa lihat sudah berapa lama diproses?',
        a: 'Ya. Tombol Status dan Cek Status menampilkan durasi proses beserta estimasi (30 menit ~ 2 hari).',
      },
      {
        q: 'Bagaimana jika verifikasi gagal setelah bayar?',
        a: 'Dalam 24 jam sejak kegagalan awal, pilih Verifikasi Ulang (instan tanpa jeda & tanpa QRIS ulang, potong saldo 33%, wajib Gmail baru) atau ajukan Refund sisa pokok (mengaktifkan jeda order baru 48 jam, +48 jam per refund berulang).',
      },
      {
        q: 'Berlaku untuk region mana?',
        a: 'Saat ini hanya mendukung akun Google dan verifikasi region Indonesia (ID).',
      },
      {
        q: 'Gimana cara klaim refund?',
        a: 'Tekan tombol Refund di @kogane_verifier_bot maksimal 24 jam sejak status failed untuk order paid. Klaim refund mengaktifkan jeda pengajuan baru 48 jam (+48 jam tiap refund berulang dalam 30 hari).',
      },
    ],
  },
  footer: {
    desc: 'Verifikasi Google AI Student via Telegram.',
    pagesTitle: 'Halaman',
    pages: [
      { label: 'Cara pesan', href: '/#cara-pesan' },
      { label: 'Status antrean', href: '/#status-bot' },
      { label: 'Menu bot', href: '/#panduan-bot' },
      { label: 'Aturan dan refund', href: '/#aturan-refund' },
    ],
    telegramTitle: 'Telegram',
  },
} as const;
