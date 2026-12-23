export const SITE = {
  name: 'Kogane Store',
  tagline: 'Bantu verifikasi status mahasiswa buat promo Google One AI Plus & AI Pro (Indonesia).',
  url: 'https://n0xght.github.io/kogane-landing',
  botUrl: 'https://t.me/kogane_verifier_bot',
  botHandle: '@kogane_verifier_bot',
  hero: {
    kicker: 'Verifikasi Mahasiswa • Region Indonesia',
    title: 'Urus verifikasi Google AI Student nggak perlu drama.',
    subtitle:
      'Mau ambil promo Google One AI Plus atau AI Pro tapi sering mental pas ngurus dokumen kampus? Biar Kogane yang kawal proses verifikasinya lewat Telegram. Kamu tinggal isi form, transfer QRIS setelah lolos cek awal, lalu tunggu beres.',
    bubble: 'Santai aja, berkasnya biar aku yang antrein. Asal jangan nyalain VPN ya!',
    primaryCta: 'Mulai di Bot Telegram',
    secondaryCta: 'Lihat Cara Pesan',
    quickFacts: [
      'Pokok Rp 25.000 + kode unik QRIS',
      'Garansi refund 24 jam jika gagal setelah bayar',
      'Cukup lewat @kogane_verifier_bot',
    ],
  },
  navLinks: [
    { label: 'Status Bot', href: '#status-bot' },
    { label: 'Cara Pesan', href: '#cara-pesan' },
    { label: 'Panduan Bot', href: '#panduan-bot' },
    { label: 'Aturan & Refund', href: '#aturan-refund' },
    { label: 'FAQ', href: '#faq' },
  ],
  activitySection: {
    kicker: 'Rekap Harian Bot',
    title: 'Papan Aktivitas Antrean',
    lead:
      'Biar nggak beli kucing dalam karung, ini rekap status proses verifikasi bot dalam 12 minggu terakhir. Hijau berarti lolos, merah gagal atau ditolak, dan abu-abu sedang antre review.',
    privacyNote: 'Snapshot anonim diperbarui berkala — tanpa data pengguna atau tautan internal.',
  },
  stepsSection: {
    kicker: 'Panduan Santai',
    title: '6 Langkah Pesan Biar Sekali Jalan Langsung Tembus',
    lead:
      'Kebanyakan gagal bukan karena berkasnya, tapi karena kesandung hal sepele kayak VPN nyala atau salah isi email. Ikuti urutan ini dari awal sampai beres.',
    steps: [
      {
        num: '01',
        title: 'Minta data sementara di bot',
        body: 'Buka @kogane_verifier_bot lalu kirim /generate. Bot kasih nama depan, nama belakang, kampus, dan tanggal lahir sementara yang aktif 24 jam. Kurang pas? Tekan Ganti Data (maks 3x per draft, jeda 15 detik, kuota 10x/hari).',
        callout: 'Kalau kuota 3x Ganti Data habis tanpa kirim link, draft otomatis reset setelah 24 jam.',
      },
      {
        num: '02',
        title: 'Buka halaman promo tanpa VPN/proxy',
        body: 'Buka one.google.com/ai-student pakai jaringan internet biasa di HP atau laptop (matikan VPN, WARP, atau proxy). Pilih dulu paket yang kamu mau: AI Plus atau AI Pro.',
        callout: 'Wajib pakai jaringan yang sama terus-menerus sampai proses konfirmasi email selesai.',
      },
      {
        num: '03',
        title: 'Isi form & samakan kolom Email dengan Gmail aktif',
        body: 'Masukkan nama, institusi, dan tanggal lahir persis seperti data /generate. Untuk kolom Email, isi pakai alamat Gmail dari akun Google yang sedang login sekarang.',
        callout: 'Jangan ngarang email lain di kolom ini, samakan dengan akun Gmail yang mau dipakai klaim.',
      },
      {
        num: '04',
        title: 'Klik Finish Verifying lalu kirim URL ke bot',
        body: 'Buka email masuk dari SheerID di browser & jaringan yang sama, klik Finish Verifying sampai muncul halaman Upload Dokumen. Salin seluruh URL di address bar (?verificationId=...) lalu kirim ke chat bot.',
        callout: 'Bot menyaring tautan terlebih dulu. Kalau masih mentah atau error, langsung ditolak gratis tanpa bayar.',
      },
      {
        num: '05',
        title: 'Review awal & bayar QRIS sesuai 3 digit unik',
        body: 'Setelah admin menyetujui preview berkas, bot kirim QRIS Dinamis senilai Rp 25.000 + kode unik 3 digit (101–999). Transfer nominal persis dalam batas waktu 2 jam, lalu tekan Saya Sudah Bayar (maks 3x konfirmasi).',
        callout: 'Pastikan transfer tepat sampai 3 digit terakhir supaya pengecekan tidak meleset.',
      },
      {
        num: '06',
        title: 'Dokumen diunggah & pantau hasil di /status',
        body: 'Begitu dana masuk (paid), bot langsung mengunggah dokumen. Proses review SheerID rata-rata makan waktu ~30 menit (maksimal ~2 hari). Kamu bisa pantau lewat /status atau tarik update langsung lewat /check.',
        callout: 'Kalau status sudah success, silakan lanjut klaim paket AI Plus / AI Pro langsung di akun Google kamu.',
      },
    ],
  },
  commandsSection: {
    kicker: 'Peta Chat Telegram',
    title: 'Arti Status Antrean & Daftar Perintah Bot',
    lead: 'Nggak usah nebak-nebak orderanmu lagi nyangkut di mana. Ini arti tiap label status dan perintah yang bisa kamu ketik.',
    statuses: [
      { code: 'queued', tone: 'neutral', desc: 'Tautan masuk antrean review admin, proses unggah, atau sedang ditinjau pihak verifikasi.' },
      { code: 'awaiting_payment', tone: 'neutral', desc: 'QRIS sudah terbit dan menunggu transfer tepat dalam waktu 2 jam.' },
      { code: 'paid', tone: 'success', desc: 'Pembayaran terkonfirmasi masuk dan pesanan diproses lebih lanjut.' },
      { code: 'success', tone: 'success', desc: 'Status mahasiswa disetujui. Silakan lanjut klaim promo mandiri di akun Google.' },
      { code: 'failed / rejected', tone: 'failed', desc: 'Verifikasi gagal atau ditolak. Jika sudah bayar (paid), masuk hak garansi refund 24 jam.' },
      { code: 'cancelled', tone: 'neutral', desc: 'Antrean dibatalkan lewat /cancel sebelum bayar atau melewati batas waktu QRIS 2 jam.' },
    ],
    commands: [
      { cmd: '/start', desc: 'Sambutan awal & menu utama' },
      { cmd: '/generate', desc: 'Buat data mahasiswa baru (aktif 24 jam)' },
      { cmd: '/status', desc: 'Lihat posisi antrean & status pembayaran' },
      { cmd: '/check', desc: 'Cek hasil review terbaru secara langsung' },
      { cmd: '/refund', desc: 'Ajukan klaim garansi refund 24 jam' },
      { cmd: '/cancel', desc: 'Batalkan antrean aktif yang belum dibayar' },
      { cmd: '/panduan', desc: 'Baca alur pemesanan singkat di chat' },
      { cmd: '/syarat', desc: 'Ringkasan ketentuan & aturan refund' },
    ],
  },
  rulesSection: {
    kicker: 'Main Jelas Dari Awal',
    title: 'Batasan Layanan, S&K & Garansi Refund',
    lead: 'Biar sama-sama enak dan nggak ada salah paham di tengah jalan, baca poin tanggung jawab dan garansi di bawah ini sebelum pesan.',
    includedTitle: 'Yang Dibantu Kogane Store',
    included: [
      'Menyediakan data identitas mahasiswa sementara khusus pengisian formulir region Indonesia.',
      'Menyaring kelayakan link di awal sebelum kamu diminta transfer QRIS.',
      'Mengunggah dokumen verifikasi setelah pembayaran terkonfirmasi dan meneruskan status review.',
      'Mengawal proses refund pokok Rp 25.000 apabila verifikasi gagal setelah status paid.',
    ],
    excludedTitle: 'Batasan & Tanggung Jawab Pengguna',
    excluded: [
      'Layanan hanya membantu proses verifikasi status mahasiswa, bukan menyediakan akun Google atau metode pembayaran paket.',
      'Proses klaim promo Google AI Plus / AI Pro sepenuhnya ditanggung masing-masing pengguna.',
      'Link klaim yang kedaluwarsa (expired) akibat telat diklaim bukan tanggung jawab layanan.',
      'Wajib menggunakan browser dan jaringan biasa yang sama tanpa VPN/proxy.',
    ],
    refundBanner: {
      title: 'Aturan Garansi Refund & Antrean',
      points: [
        'Status success bersifat final dan tidak dapat di-refund.',
        'Garansi refund berlaku 24 jam khusus pesanan berstatus paid yang berakhir failed atau rejected.',
        'Nominal refund adalah pokok flat Rp 25.000. Kode unik 3 digit (101–999) dianggap sebagai biaya operasional bot dan tidak ikut di-refund.',
        'Maksimal 1 antrean aktif per akun dan kuota 5 order per hari.',
        'Setiap Queue ID bersifat sekali pakai (hangus setelah selesai, gagal, atau batal).',
        'Aktivitas spam atau pencet konfirmasi bayar berulang tanpa transfer dapat memicu blokir otomatis.',
      ],
    },
  },
  faqSection: {
    kicker: 'Sering Ditanyakan',
    title: 'Yang Biasanya Bikin Ragu Sebelum Klik Bot',
    items: [
      {
        q: 'Kenapa nggak boleh pakai VPN atau proxy saat buka link promo?',
        a: 'Sistem keamanan SheerID sensitif terhadap IP anonim atau lokasi yang meloncat-loncat. Memakai jaringan biasa yang konsisten dari buka tautan awal sampai klik Finish Verifying jauh mengurangi risiko sesi langsung ditolak.',
      },
      {
        q: 'Kolom Email pas ngisi form SheerID harus diisi email apa?',
        a: 'Isi dengan alamat Gmail dari akun Google yang sedang login dan kamu pakai untuk klaim promo AI Plus / AI Pro tersebut. Jangan memakai alamat email asal.',
      },
      {
        q: 'Saya sudah pencet Ganti Data 3x dan nggak jadi kirim link. Bisa /generate lagi nanti?',
        a: 'Bisa. Satu draft yang belum disubmit punya batas Ganti Data 3x dan otomatis kedaluwarsa setelah 24 jam. Begitu lewat 24 jam, perintah /generate langsung membuat data baru dengan kuota 3/3 lagi. Perintah /cancel hanya membatalkan antrean yang sudah mengirim link.',
      },
      {
        q: 'Kalau QRIS sudah keluar tapi lupa bayar lewat 2 jam, apa Queue ID masih bisa dipakai?',
        a: 'Tidak. Queue ID yang melewati batas waktu 2 jam otomatis dibatalkan (cancelled) dan hangus. Kamu cukup ketik /generate ulang untuk memulai sesi baru.',
      },
      {
        q: 'Kenapa kode unik 3 digit tidak ikut kembali saat refund?',
        a: 'Kode unik 101–999 berfungsi membedakan nominal antrean QRIS sekaligus menjadi biaya operasional bot. Garansi pengembalian dana untuk pesanan paid yang failed/rejected berlaku flat untuk nominal pokok Rp 25.000.',
      },
      {
        q: 'Gimana cara ajukan refund kalau status saya failed setelah bayar?',
        a: 'Masuk ke @kogane_verifier_bot dan ketik /refund dalam waktu 24 jam setelah status dinyatakan gagal, lalu ikuti panduan pengiriman Queue ID, bukti QRIS, dan nomor rekening atau e-wallet langsung melalui alur di bot.',
      },
    ],
  },
  footer: {
    title: 'Siap coba sekarang? Ngobrol langsung sama Kogane di Telegram.',
    cta: 'Buka @kogane_verifier_bot',
    note: 'Kogane Store • Panduan pengguna layanan verifikasi status mahasiswa (Indonesia).',
  },
} as const;
