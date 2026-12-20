import type { FaqItem, HelpCategory, HelpGuide } from '../types/expedition';

export const HELP_CATEGORIES: HelpCategory[] = [
  {
    id: 'trip-planning-help',
    title: 'Trip Planning Help',
    titleId: 'Bantuan Perencanaan Perjalanan',
    description: 'Create custom trips, organize travel dates, and save multi-day routes.',
    descriptionId: 'Buat perjalanan khusus, atur tanggal, dan simpan rute harian.',
  },
  {
    id: 'destination-information',
    title: 'Destination Information',
    titleId: 'Informasi Destinasi',
    description: 'Learn how verified coordinates, seasons, and UNESCO links are curated.',
    descriptionId: 'Pelajari cara koordinat, musim kunjungan, dan tautan UNESCO diverifikasi.',
  },
  {
    id: 'account-and-profile',
    title: 'Account & Profile',
    titleId: 'Akun & Profil',
    description: 'Manage Guest Mode storage or optional Supabase sign-in credentials.',
    descriptionId: 'Kelola penyimpanan Mode Tamu atau akun Supabase opsional.',
  },
  {
    id: 'saved-destinations-and-favorites',
    title: 'Saved Destinations & Favorites',
    titleId: 'Destinasi Tersimpan & Favorit',
    description: 'Bookmark favorite islands, valleys, and international landmarks.',
    descriptionId: 'Simpan destinasi favorit Nusantara maupun internasional.',
  },
  {
    id: 'itinerary-and-schedule',
    title: 'Itinerary & Schedule',
    titleId: 'Rencana Harian & Jadwal',
    description: 'Add custom activities, change day assignments, and reorder itinerary items.',
    descriptionId: 'Tambah aktivitas khusus, ubah hari, dan atur ulang urutan rencana.',
  },
  {
    id: 'maps-and-navigation',
    title: 'Maps & Navigation',
    titleId: 'Peta & Navigasi',
    description: 'Explore interactive Leaflet OpenStreetMap layers and nearby landmarks.',
    descriptionId: 'Jelajahi peta Leaflet OpenStreetMap interaktif dan titik terdekat.',
  },
  {
    id: 'technical-issues',
    title: 'Technical Issues',
    titleId: 'Masalah Teknis',
    description: 'Troubleshoot browser persistence, map tile loading, or ticket forms.',
    descriptionId: 'Atasi kendala penyimpanan browser, pemuatan peta, atau formulir tiket.',
  },
  {
    id: 'travel-guidelines-and-safety',
    title: 'Travel Guidelines & Safety',
    titleId: 'Panduan & Keselamatan Perjalanan',
    description: 'Important notes on park permits, altitude, weather, and official sources.',
    descriptionId: 'Catatan penting mengenai izin taman nasional, ketinggian, dan sumber resmi.',
  },
  {
    id: 'contact-support',
    title: 'Contact Support',
    titleId: 'Hubungi Dukungan',
    description: 'Open a support ticket or manage replies in your ticket inbox.',
    descriptionId: 'Buat tiket bantuan atau pantau balasan di kotak masuk tiket Anda.',
  },
];

export const HELP_FAQS: FaqItem[] = [
  {
    id: 'faq-create-trip',
    categoryId: 'trip-planning-help',
    popular: true,
    question: 'How do I create and save a custom trip plan?',
    questionId: 'Bagaimana cara membuat dan menyimpan rencana perjalanan?',
    answer:
      'Open the Trip Planner tab (or click "Add to Trip" on any destination page), fill in a trip title, destination, valid start/return dates, and traveler count, then submit. Your trip is saved immediately to Guest Mode localStorage—or synced to your Supabase account if configured.',
    answerId:
      'Buka menu Rencana Perjalanan (atau klik "Tambah ke Rencana" pada halaman destinasi), isi judul perjalanan, destinasi, tanggal berangkat/pulang, dan jumlah pelancong. Rencana tersimpan langsung di browser Anda atau akun Supabase jika dikonfigurasi.',
    relatedIds: ['faq-guest-vs-supabase', 'faq-reorder-itinerary'],
  },
  {
    id: 'faq-live-booking',
    categoryId: 'trip-planning-help',
    popular: true,
    question: 'Does Arunika Explorer book live flights, hotels, or charge payments?',
    questionId: 'Apakah Arunika Explorer memesan tiket pesawat, hotel, atau memproses pembayaran?',
    answer:
      'No. Arunika Explorer is an authentic travel discovery and itinerary planning platform. It does not process financial payments or issue automated airline, ferry, or hotel bookings. Inquiry forms either transmit via an explicitly configured Formspree endpoint or launch a pre-filled WhatsApp brief.',
    answerId:
      'Tidak. Arunika Explorer adalah platform penemuan destinasi dan perencanaan perjalanan. Platform ini tidak memproses pembayaran atau menerbitkan reservasi otomatis. Formulir pertanyaan hanya dikirim melalui Formspree (jika dikonfigurasi) atau tautan WhatsApp.',
    relatedIds: ['faq-cost-estimator', 'faq-create-trip'],
  },
  {
    id: 'faq-cost-estimator',
    categoryId: 'trip-planning-help',
    question: 'Where do prices in the Trip Cost Estimator come from?',
    questionId: 'Dari mana angka harga pada Estimator Biaya Perjalanan berasal?',
    answer:
      'All cost rows in the Trip Cost Estimator come strictly from values you enter yourself across Transportation, Accommodation, Food, Activities, and Other expenses. We never fabricate airfares, hotel nightly rates, or hidden conversion fees.',
    answerId:
      'Semua baris biaya di Estimator Biaya berasal sepenuhnya dari nilai yang Anda masukkan sendiri untuk Transportasi, Akomodasi, Makanan, Aktivitas, dan Pengeluaran Lainnya. Kami tidak mengarang tarif penerbangan atau hotel.',
    relatedIds: ['faq-live-booking'],
  },
  {
    id: 'faq-data-verification',
    categoryId: 'destination-information',
    popular: true,
    question: 'How is destination information verified?',
    questionId: 'Bagaimana informasi destinasi diverifikasi?',
    answer:
      'Every destination profile references verifiable geographic records (UNESCO World Heritage listings, UNESCO Biosphere reserves, public Wikipedia/national park registries, and Wikimedia Commons photography with explicit CC-licensed attribution). Whenever specific commercial pricing or permit schedules vary, Arunika honestly notes official portals or displays "Information unavailable".',
    answerId:
      'Setiap profil destinasi merujuk catatan geografis nyata (Situs Warisan Dunia UNESCO, Cagar Biosfer UNESCO, taman nasional resmi, dan foto Wikimedia Commons berlisensi CC). Jika tarif resmi bervariasi, kami mencantumkan tautan resmi atau menampilkan "Informasi tidak tersedia".',
    relatedIds: ['faq-image-credits'],
  },
  {
    id: 'faq-image-credits',
    categoryId: 'destination-information',
    question: 'Are the destination photographs real, and how can I view image licenses?',
    questionId: 'Apakah seluruh foto destinasi asli, dan di mana melihat lisensinya?',
    answer:
      'Yes. Zero AI-generated photographs are used anywhere on Arunika Explorer. Every image links directly to its photographer, Creative Commons license, and Wikimedia Commons source page via image captions and the Footer Attribution dialog.',
    answerId:
      'Ya. Tidak ada satu pun gambar AI generatif di Arunika Explorer. Setiap foto dilengkapi nama fotografer, lisensi Creative Commons, dan tautan sumber asli Wikimedia Commons di footer dan keterangan gambar.',
    relatedIds: ['faq-data-verification'],
  },
  {
    id: 'faq-guest-vs-supabase',
    categoryId: 'account-and-profile',
    popular: true,
    question: 'What is the difference between Guest Mode and a Supabase Account?',
    questionId: 'Apa perbedaan Mode Tamu dan Akun Supabase?',
    answer:
      'By default, Guest Mode stores your favorites, custom itineraries, cost estimates, and support tickets securely in your browser’s localStorage on this device. When a site administrator configures VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY, email sign-up, login, password reset, and multi-device PostgreSQL sync become active automatically.',
    answerId:
      'Secara bawaan, Mode Tamu menyimpan favorit, rencana harian, estimasi biaya, dan tiket bantuan di localStorage browser pada perangkat ini. Jika administrator mengatur VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY, pendaftaran email, masuk, reset sandi, dan sinkronisasi database aktif otomatis.',
    relatedIds: ['faq-create-trip', 'faq-ticket-persistence'],
  },
  {
    id: 'faq-reset-password',
    categoryId: 'account-and-profile',
    question: 'How do I reset my password if authentication is enabled?',
    questionId: 'Bagaimana cara mengatur ulang kata sandi jika autentikasi diaktifkan?',
    answer:
      'Open Dashboard > Account & Mode, enter your account email in the password reset control, and click "Send Password Reset Email". When Supabase Auth is connected, Supabase dispatches a recovery email directly.',
    answerId:
      'Buka Dasbor > Akun & Mode, masukkan email akun Anda, lalu klik "Kirim Email Atur Ulang Sandi". Jika Supabase Auth terhubung, tautan pemulihan akan dikirim ke email Anda.',
    relatedIds: ['faq-guest-vs-supabase'],
  },
  {
    id: 'faq-save-favorites',
    categoryId: 'saved-destinations-and-favorites',
    question: 'How do I bookmark and review Saved Destinations?',
    questionId: 'Bagaimana cara menandai dan melihat Destinasi Favorit?',
    answer:
      'Click "Save Favorite" on any Explore card or Destination Detail header. Your bookmarked destinations appear immediately inside the Saved Destinations section of your Personal Dashboard.',
    answerId:
      'Klik "Simpan Favorit" pada kartu Jelajahi atau halaman Detail Destinasi. Destinasi yang disimpan langsung tampil pada bagian Destinasi Favorit di Dasbor Pribadi.',
    relatedIds: ['faq-guest-vs-supabase'],
  },
  {
    id: 'faq-reorder-itinerary',
    categoryId: 'itinerary-and-schedule',
    popular: true,
    question: 'Can I reorder days or edit activities inside my itinerary?',
    questionId: 'Bisakah saya mengubah urutan atau mengedit aktivitas dalam rencana harian?',
    answer:
      'Yes. Inside Trip Planner, select any saved trip, add activities from destination highlights or custom entries, assign them to any day number, and use the Up / Down controls to adjust ordering.',
    answerId:
      'Ya. Di dalam Perencana Perjalanan, pilih perjalanan yang tersimpan, tambahkan aktivitas khusus atau saran destinasi, pilih nomor hari, dan gunakan tombol Naik/Turun untuk mengatur urutan.',
    relatedIds: ['faq-create-trip'],
  },
  {
    id: 'faq-map-tiles',
    categoryId: 'maps-and-navigation',
    question: 'How does the Interactive Map load geographic boundaries and markers?',
    questionId: 'Bagaimana Peta Interaktif memuat batas wilayah dan penanda lokasi?',
    answer:
      'Arunika Explorer embeds Leaflet with OpenStreetMap base tiles and verified numeric latitude/longitude coordinates for all 9 destinations and their nearby landmarks. Toggle "Show Nearby Attraction Pins" to inspect sub-locations directly.',
    answerId:
      'Arunika Explorer menggunakan Leaflet dengan ubin peta OpenStreetMap dan koordinat lintang/bujur terverifikasi untuk seluruh 9 destinasi beserta titik terdekatnya.',
    relatedIds: ['faq-map-blank'],
  },
  {
    id: 'faq-map-blank',
    categoryId: 'technical-issues',
    question: 'Why might map tiles fail to appear in an offline or restricted network?',
    questionId: 'Mengapa ubin peta kadang tidak muncul pada jaringan offline atau terbatas?',
    answer:
      'OpenStreetMap base tiles require outbound HTTPS access to tile.openstreetmap.org. If a firewall or offline browser blocks external tile requests, interactive destination markers and lists on the left panel still remain clickable.',
    answerId:
      'Ubin OpenStreetMap membutuhkan akses HTTPS keluar ke tile.openstreetmap.org. Jika firewall atau jaringan offline memblokir ubin peta, daftar destinasi di panel kiri tetap dapat dipilih.',
    relatedIds: ['faq-map-tiles'],
  },
  {
    id: 'faq-bilingual-toggle',
    categoryId: 'technical-issues',
    question: 'How do I switch the interface between English and Indonesian?',
    questionId: 'Bagaimana cara mengganti bahasa antara Inggris dan Indonesia?',
    answer:
      'Use the EN / ID language switch in the mobile navigation drawer, sub-page toolbars, Dashboard Settings, or Footer. Your language preference is saved across page reloads.',
    answerId:
      'Gunakan tombol bahasa EN / ID di menu seluler, bilah atas halaman konten, Pengaturan Dasbor, atau Footer. Pilihan bahasa Anda tersimpan otomatis.',
    relatedIds: ['faq-guest-vs-supabase'],
  },
  {
    id: 'faq-permits-parks',
    categoryId: 'travel-guidelines-and-safety',
    question: 'Do national parks like Raja Ampat, Komodo, or Machu Picchu require permits?',
    questionId: 'Apakah taman nasional seperti Raja Ampat, Komodo, atau Machu Picchu membutuhkan izin masuk?',
    answer:
      'Yes. Protected sanctuaries require official government permits or timed-circuit tickets (for example, the Raja Ampat Marine Park tag, Komodo National Park ranger registration, or Peru Ministry of Culture timed Machu Picchu tickets). Always verify directly with official authorities prior to departure.',
    answerId:
      'Ya. Kawasan konservasi mewajibkan izin resmi atau tiket masuk berjadwal (seperti kartu masuk KKPD Raja Ampat, pendaftaran resmi Balai Taman Nasional Komodo, atau tiket resmi Kementerian Kebudayaan Peru untuk Machu Picchu).',
    relatedIds: ['faq-altitude-sea'],
  },
  {
    id: 'faq-altitude-sea',
    categoryId: 'travel-guidelines-and-safety',
    question: 'What physical precautions apply for Bromo, Machu Picchu, or open ocean crossings?',
    questionId: 'Apa persiapan fisik untuk Gunung Bromo, Machu Picchu, atau penyeberangan laut?',
    answer:
      'High-altitude basins (Mount Bromo at ~2,100–2,770m; Machu Picchu citadel at ~2,430m via Cusco at ~3,399m) require warm pre-dawn clothing and gradual acclimatization. Open-strait crossings in Raja Ampat, Komodo, and Lofoten depend closely on marine weather advisories.',
    answerId:
      'Kawasan dataran tinggi (Gunung Bromo ~2.100–2.770m; Machu Picchu ~2.430m via Cusco ~3.399m) memerlukan pakaian hangat dini hari dan aklimatisasi bertahap. Penyeberangan laut di Raja Ampat, Komodo, dan Lofoten bergantung pada peringatan cuaca maritim.',
    relatedIds: ['faq-permits-parks'],
  },
  {
    id: 'faq-ticket-persistence',
    categoryId: 'contact-support',
    popular: true,
    question: 'Where do Support Tickets go when submitted in the Help Center?',
    questionId: 'Ke mana tiket bantuan dikirim saat saya mengirimkannya di Pusat Bantuan?',
    answer:
      'Tickets are saved directly into your Support Tickets inbox with a unique reference code (either inside Guest Mode localStorage on this browser, or inside your Supabase PostgreSQL support_tickets table when configured). You can review status and post follow-up messages anytime.',
    answerId:
      'Tiket langsung tersimpan ke kotak masuk Tiket Bantuan Anda lengkap dengan kode referensi unik (di localStorage browser pada Mode Tamu, atau di tabel support_tickets Supabase jika terhubung). Anda dapat memantau status dan menambahkan catatan lanjutan kapan saja.',
    relatedIds: ['faq-guest-vs-supabase', 'faq-live-booking'],
  },
];

export const HELP_GUIDES: HelpGuide[] = [
  {
    id: 'guide-plan-trip',
    categoryId: 'trip-planning-help',
    title: 'Building Your First Multi-Day Itinerary & Cost Estimate',
    titleId: 'Menyusun Rencana Harian & Estimasi Biaya Pertama Anda',
    summary: 'Step-by-step workflow to organize dates, activities, and user-entered budget rows.',
    summaryId: 'Panduan langkah demi langkah mengatur tanggal, aktivitas, dan rincian biaya pribadi.',
    steps: [
      'Select a destination from Explore Destinations or click Plan Your Trip.',
      'Specify Start and Return dates in Trip Planner along with your traveler count.',
      'Add suggested route landmarks or custom activities day by day, and adjust order using Up/Down buttons.',
      'Log your researched Transportation, Accommodation, Food, and Activity figures in the Cost Estimator and toggle USD/IDR.',
    ],
    stepsId: [
      'Pilih destinasi dari halaman Jelajahi atau klik Rencanakan Perjalanan.',
      'Isi Tanggal Berangkat, Tanggal Pulang, dan jumlah pelancong di Perencana Perjalanan.',
      'Tambahkan aktivitas saran atau aktivitas pribadi per hari dan atur urutannya dengan tombol Naik/Turun.',
      'Masukkan hasil riset biaya Transportasi, Akomodasi, Makanan, dan Aktivitas pada Estimator Biaya lalu pilih USD atau IDR.',
    ],
  },
  {
    id: 'guide-supabase-optional',
    categoryId: 'account-and-profile',
    title: 'Guest Mode vs. Optional Supabase Cloud Sync',
    titleId: 'Mode Tamu vs. Sinkronisasi Cloud Supabase Opsional',
    summary: 'Understand how data persists with zero setup versus connecting your own Supabase project.',
    summaryId: 'Pahami cara penyimpanan lokal otomatis dibandingkan dengan proyek Supabase Anda sendiri.',
    steps: [
      'With no environment keys set, Arunika operates transparently in Guest Mode using browser localStorage.',
      'To enable multi-device login and database storage, run /supabase/schema.sql inside your Supabase SQL Editor.',
      'Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your environment variables and redeploy.',
    ],
    stepsId: [
      'Tanpa kunci lingkungan tambahan, Arunika berjalan jujur dalam Mode Tamu via localStorage browser.',
      'Untuk mengaktifkan login lintas perangkat, jalankan /supabase/schema.sql di SQL Editor Supabase Anda.',
      'Atur VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY pada variabel lingkungan dan deploy ulang.',
    ],
  },
  {
    id: 'guide-map-exploration',
    categoryId: 'maps-and-navigation',
    title: 'Navigating Verified Destination & Attraction Coordinates',
    titleId: 'Menjelajahi Koordinat Destinasi & Daya Tarik Terverifikasi',
    summary: 'How to filter, pan, and inspect sub-landmarks on the Leaflet OpenStreetMap explorer.',
    summaryId: 'Cara menyaring, memindahkan fokus, dan memeriksa titik wisata terdekat di peta Leaflet.',
    steps: [
      'Open the Map tab from the top navigation or Dashboard.',
      'Filter pins by typing a destination name or country, or toggle "Show Nearby Attraction Pins".',
      'Click any card in the directory rail to fly smoothly to its exact geographic coordinates.',
    ],
    stepsId: [
      'Buka tab Peta dari navigasi atas atau Dasbor Pribadi.',
      'Saring penanda menggunakan kotak pencarian atau aktifkan "Tampilkan Titik Daya Tarik Terdekat".',
      'Klik kartu destinasi mana saja di daftar samping untuk memindahkan kamera peta ke koordinatnya.',
    ],
  },
];
