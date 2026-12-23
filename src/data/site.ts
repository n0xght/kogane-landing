export const SITE = {
  name: 'Kogane Store',
  tagline: 'Bantu verifikasi status mahasiswa Google AI Student (AI Plus / AI Pro) region Indonesia.',
  url: 'https://kogane.env.pm',
  botUrl: 'https://t.me/kogane_verifier_bot',
  botHandle: '@kogane_verifier_bot',
  hero: {
    title: 'Verifikasi Google AI Student, kelar tanpa drama.',
    subtitle: 'Bantu verifikasi mahasiswa (ID) buat promo AI Plus / AI Pro. Pokok Rp 25.000 + kode unik QRIS.',
    bubble: 'Beresin berkas, no VPN!',
    primaryCta: 'Chat @kogane_verifier_bot',
    secondaryCta: 'Cara Pesan',
  },
  navLinks: [
    { label: 'Status', href: '#status-bot' },
    { label: 'Cara Pesan', href: '#cara-pesan' },
    { label: 'Bot', href: '#panduan-bot' },
    { label: 'Aturan', href: '#aturan-refund' },
    { label: 'FAQ', href: '#faq' },
  ],
  activitySection: {
    title: '50 Antrean Terakhir',
    lead: '1 kotak = 1 percobaan. Hijau lolos · Merah gagal · Abu-abu antre.',
  },
  stepsSection: {
    title: 'Cara Pesan',
    steps: [
      {
        title: 'Ketik /generate',
        body: 'Dapat data mahasiswa (aktif 24 jam, ganti data maks 3x/draft).',
      },
      {
        title: 'Buka link promo, no VPN',
        body: 'Buka one.google.com/ai-student di jaringan biasa yang sama, pilih AI Plus atau AI Pro.',
      },
      {
        title: 'Email = Gmail aktif',
        body: 'Isi form sesuai data bot; samakan kolom Email dengan Gmail yang sedang login.',
      },
      {
        title: 'Klik Finish Verifying & kirim URL',
        body: 'Buka email SheerID di jaringan sama, salin URL (?verificationId=...), kirim ke bot.',
      },
      {
        title: 'Bayar QRIS (2 jam)',
        body: 'Lolos cek awal, transfer Rp 25.000 + kode unik 3 digit, lalu tekan Sudah Bayar (maks 3x).',
      },
      {
        title: 'Pantau hasil',
        body: 'Dokumen dikirim otomatis (~30 menit–2 hari). Cek lewat /status atau /check.',
      },
    ],
  },
  commandsSection: {
    title: 'Perintah & Status Bot',
    statuses: [
      { code: 'queued', tone: 'neutral', desc: 'Antre review / upload / review akhir' },
      { code: 'awaiting_payment', tone: 'neutral', desc: 'Tunggu transfer QRIS (2 jam)' },
      { code: 'paid', tone: 'success', desc: 'Dana masuk, lanjut proses' },
      { code: 'success', tone: 'success', desc: 'Lolos — silakan klaim promo mandiri' },
      { code: 'failed', tone: 'failed', desc: 'Gagal — klaim refund 24 jam jika paid' },
      { code: 'cancelled', tone: 'neutral', desc: 'Batal / lewat batas bayar (hangus)' },
    ],
    commands: [
      { cmd: '/generate', desc: 'Buat data mahasiswa (reset 24 jam)' },
      { cmd: '/status', desc: 'Cek antrean & pembayaran' },
      { cmd: '/check', desc: 'Update review terbaru' },
      { cmd: '/refund', desc: 'Klaim refund pokok (24 jam)' },
      { cmd: '/cancel', desc: 'Batal sebelum bayar' },
      { cmd: '/panduan & /syarat', desc: 'Alur lengkap & ketentuan' },
    ],
  },
  rulesSection: {
    title: 'Ketentuan & Refund',
    rules: [
      'Hanya bantu verifikasi mahasiswa; klaim AI Plus/Pro mandiri & link expired di luar tanggung jawab kami.',
      'Wajib browser & jaringan biasa yang sama (tanpa VPN/proxy) dari awal sampai selesai.',
      'Maks 1 antrean aktif & 5 order/hari; Queue ID sekali pakai (hangus setelah selesai/batal).',
      'Status success tidak bisa di-refund; kode unik QRIS = biaya bot (tidak kembali).',
      'Garansi refund 24 jam (pokok flat Rp 25.000) khusus order paid yang failed/rejected lewat /refund.',
    ],
  },
  faqSection: {
    title: 'FAQ',
    items: [
      {
        q: 'Kenapa dilarang pakai VPN/proxy?',
        a: 'IP yang berubah-ubah memicu tolak keamanan otomatis. Gunakan jaringan biasa yang sama sampai Finish Verifying.',
      },
      {
        q: 'Kolom Email diisi apa?',
        a: 'Samakan persis dengan alamat Gmail akun Google yang sedang login untuk klaim promo.',
      },
      {
        q: 'Sudah Ganti Data 3x tapi batal kirim link?',
        a: 'Draft otomatis reset setelah 24 jam. Perintah /cancel hanya membatalkan antrean yang sudah kirim link.',
      },
      {
        q: 'Cara klaim refund kalau gagal?',
        a: 'Ketik /refund di @kogane_verifier_bot maksimal 24 jam setelah status failed.',
      },
    ],
  },
  footer: {
    title: 'Langsung gas ke bot Telegram.',
    cta: 'Buka @kogane_verifier_bot',
    note: 'Kogane Store',
  },
} as const;
