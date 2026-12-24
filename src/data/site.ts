export const SITE = {
  name: 'Kogane Store',
  tagline: 'Bantu verifikasi mahasiswa Google AI Student region Indonesia lewat bot Telegram, pokok Rp 25.000 dengan garansi refund 24 jam.',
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
    meta: 'Pokok Rp 25.000 + kode unik QRIS. Gagal? Refund 24 jam.',
    receiptTitle: 'Kogane Verifier',
    rows: [
      { key: 'Layanan', val: 'AI Plus / AI Pro', mono: false },
      { key: 'Estimasi', val: '~30m s.d. 2 hari', mono: true },
      { key: 'Garansi', val: 'Refund pokok 24 jam', mono: false },
      { key: 'Tarif pokok', val: 'Rp 25.000', mono: true },
    ],
  },
  stepsSection: {
    title: '6 langkah singkat',
    desc: 'Fokus ekstra di langkah 02 dan 03.',
    steps: [
      {
        title: 'Ketik /generate',
        body: 'Dapat data pendaftaran aktif 24 jam (ganti maks 3x/draft).',
      },
      {
        title: 'Buka promo, matiin VPN',
        body: 'Buka one.google.com/ai-student di jaringan biasa, pilih AI Plus / AI Pro.',
        badge: 'Tanpa VPN/proxy',
      },
      {
        title: 'Samain email Gmail login',
        body: 'Isi form ikut data bot, kolom Email pakai Gmail akun klaim.',
        badge: 'Wajib Gmail klaim',
      },
      {
        title: 'Kirim URL SheerID',
        body: 'Klik Finish Verifying di email pada jaringan sama, salin URL (?verificationId=…).',
      },
      {
        title: 'Bayar QRIS',
        body: 'Transfer Rp 25.000 + kode unik, klik Saya Sudah Bayar (maks 3x).',
      },
      {
        title: 'Tunggu hasilnya',
        body: 'Estimasi ~30m s.d. 2 hari. Pantau lewat /status atau /check.',
      },
    ],
  },
  statusSection: {
    title: 'Status antrean',
  },
  commandsSection: {
    title: 'Perintah dan status',
    desc: 'Klik salin, tempel di Telegram, beres.',
    commands: [
      { cmd: '/generate', desc: 'Data pendaftaran (24 jam)' },
      { cmd: '/status', desc: 'Cek antrean, bayar & durasi' },
      { cmd: '/check', desc: 'Cek hasil terbaru' },
      { cmd: '/refund', desc: 'Refund pokok (24 jam)' },
      { cmd: '/cancel', desc: 'Batal sebelum bayar' },
      { cmd: '/panduan', desc: 'Alur lengkap' },
      { cmd: '/syarat', desc: 'Ketentuan & refund' },
    ],
    statuses: [
      { code: 'queued', desc: 'Dalam antrean / proses' },
      { code: 'awaiting_payment', desc: 'Tunggu pembayaran QRIS' },
      { code: 'paid', desc: 'Dana masuk, diproses' },
      { code: 'verified', desc: 'Lolos, klaim mandiri' },
      { code: 'failed', desc: 'Gagal, refund 24 jam' },
      { code: 'cancelled', desc: 'Batal / kedaluwarsa' },
      { code: 'refunded', desc: 'Refund pokok selesai' },
    ],
  },
  rulesSection: {
    title: 'Aturan dan refund',
    price: 'Rp 25.000',
    desc: 'Gagal setelah bayar? Pokok Rp 25.000 balik dalam 24 jam.',
    cta: 'Klaim refund di bot',
    rules: [
      'Hanya bantu verifikasi status mahasiswa; klaim AI Plus/Pro & link expired tanggung jawab pengguna.',
      'Browser dan jaringan biasa wajib sama sampai Finish Verifying, tanpa VPN/proxy.',
      'Maks 1 antrean aktif dan 5 order/hari; Queue ID sekali pakai.',
      'Konfirmasi bayar QRIS maks 3x; pembayaran lewat batas otomatis dibatalkan.',
      'Status verified non-refund; kode unik QRIS untuk biaya bot.',
      'Refund 24 jam (pokok Rp 25.000) khusus order paid yang failed via /refund.',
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
        a: 'Ya. Saat status queued, /status dan /check menampilkan durasi proses beserta estimasi (~30 menit, maks ~2 hari).',
      },
      {
        q: 'Sudah ganti data 3x lalu batal kirim link?',
        a: 'Draft otomatis reset 24 jam. /cancel khusus antrean yang sudah kirim link.',
      },
      {
        q: 'Berlaku untuk region mana?',
        a: 'Saat ini hanya mendukung akun Google dan verifikasi region Indonesia (ID).',
      },
      {
        q: 'Gimana cara klaim refund?',
        a: 'Ketik /refund di @kogane_verifier_bot maks 24 jam setelah status failed untuk order paid.',
      },
    ],
  },
  footer: {
    desc: 'Verifikasi Google AI Student via Telegram.',
    pagesTitle: 'Halaman',
    pages: [
      { label: 'Cara pesan', href: '/#cara-pesan' },
      { label: 'Status antrean', href: '/#status-bot' },
      { label: 'Perintah bot', href: '/#panduan-bot' },
      { label: 'Aturan dan refund', href: '/#aturan-refund' },
    ],
    telegramTitle: 'Telegram',
  },
} as const;
