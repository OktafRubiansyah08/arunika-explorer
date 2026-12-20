import type { AppLanguage } from '../types/expedition';

export interface TranslationBundle {
  nav: {
    explore: string;
    map: string;
    planner: string;
    journal: string;
    help: string;
    dashboard: string;
    home: string;
    closeMenu: string;
    openMenu: string;
    languageLabel: string;
  };
  common: {
    informationUnavailable: string;
    saveFavorite: string;
    savedFavorite: string;
    addToTrip: string;
    viewDestination: string;
    backToExplore: string;
    backToHome: string;
    planningOnlyBadge: string;
    estimateOnlyBadge: string;
    guestModeNotice: string;
    verifiedSourceLabel: string;
    lastVerifiedLabel: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    scrollLabel: string;
  };
  explore: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    regionLabel: string;
    categoryLabel: string;
    sortLabel: string;
    gridView: string;
    listView: string;
    loadMore: string;
    resetFilters: string;
    noResultsTitle: string;
    noResultsDesc: string;
  };
  detail: {
    overviewHeading: string;
    attractionsHeading: string;
    itineraryHeading: string;
    itineraryDisclaimer: string;
    travelInfoHeading: string;
    accessHub: string;
    localTransit: string;
    conservationStatus: string;
    terrainNotes: string;
    entryFeeNote: string;
    galleryHeading: string;
    mapHeading: string;
    relatedHeading: string;
    referencesHeading: string;
  };
  map: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    showAttractions: string;
    flyToAll: string;
    openDetail: string;
  };
  planner: {
    eyebrow: string;
    title: string;
    subtitle: string;
    newTripHeading: string;
    myTripsHeading: string;
    tripTitleLabel: string;
    destinationLabel: string;
    startDateLabel: string;
    endDateLabel: string;
    travelersLabel: string;
    notesLabel: string;
    createTripBtn: string;
    itineraryHeading: string;
    addActivityBtn: string;
    budgetHeading: string;
    budgetDisclaimer: string;
    addExpenseBtn: string;
    totalEstimated: string;
    noTripsTitle: string;
    noTripsDesc: string;
  };
  dashboard: {
    welcomeGuest: string;
    welcomeUser: string;
    overviewTab: string;
    tripsTab: string;
    favoritesTab: string;
    mapTab: string;
    settingsTab: string;
    currentTrips: string;
    upcomingTrips: string;
    pastTrips: string;
    popularDestinations: string;
    quickCreate: string;
    authHeading: string;
    signIn: string;
    signUp: string;
    resetPassword: string;
    signOut: string;
  };
  help: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    popularTitle: string;
    categoriesTitle: string;
    faqTitle: string;
    guidesTitle: string;
    contactTitle: string;
    ticketsTitle: string;
    helpful: string;
    notHelpful: string;
    submitTicketBtn: string;
    replyPlaceholder: string;
    sendReplyBtn: string;
  };
  notFound: {
    eyebrow: string;
    title: string;
    subtitle: string;
    backHome: string;
    backExplore: string;
  };
}

export const TRANSLATIONS: Record<AppLanguage, TranslationBundle> = {
  en: {
    nav: {
      explore: 'EXPLORE',
      map: 'MAP',
      planner: 'PLANNER',
      journal: 'JOURNAL',
      help: 'HELP',
      dashboard: 'DASHBOARD',
      home: 'HOME',
      closeMenu: 'Close navigation menu',
      openMenu: 'Open navigation menu',
      languageLabel: 'Language',
    },
    common: {
      informationUnavailable: 'Information unavailable',
      saveFavorite: 'Save Favorite',
      savedFavorite: 'Saved',
      addToTrip: 'Add to Trip',
      viewDestination: 'Destination Details',
      backToExplore: 'Back to Explore',
      backToHome: 'Back to Home',
      planningOnlyBadge: 'Planning workspace only — not a live reservation',
      estimateOnlyBadge: 'Estimate Only — Based strictly on user-entered values',
      guestModeNotice:
        'Guest Mode active: saved trips, favorites, and support tickets are stored locally in your browser.',
      verifiedSourceLabel: 'Reference Source',
      lastVerifiedLabel: 'Last Verified',
    },
    hero: {
      eyebrow: 'Wayag, Raja Ampat · Indonesian Archipelago & Beyond',
      title: 'Adventure Beyond The Ordinary',
      subtitle:
        'Discover extraordinary destinations, verified geographical context, and thoughtful journey planning across the Indonesian archipelago and select global frontiers.',
      ctaPrimary: 'EXPLORE DESTINATIONS',
      ctaSecondary: 'PLAN YOUR TRIP',
      scrollLabel: 'Scroll',
    },
    explore: {
      eyebrow: 'Verified Destination Directory',
      title: 'Explore Destinations',
      subtitle:
        'Browse real-world coastal sanctuaries, volcanic highlands, and cultural heritage regions—filter by region, landscape category, or visiting window.',
      searchPlaceholder: 'Search destination, country, region, or activity...',
      regionLabel: 'Region',
      categoryLabel: 'Category',
      sortLabel: 'Sort by',
      gridView: 'Grid',
      listView: 'List',
      loadMore: 'Load More Destinations',
      resetFilters: 'Reset All Filters',
      noResultsTitle: 'No matching destinations found',
      noResultsDesc:
        'Adjust your search term, region, or landscape category to see verified destinations.',
    },
    detail: {
      overviewHeading: 'Destination Overview',
      attractionsHeading: 'Notable Attractions & Field Activities',
      itineraryHeading: 'Suggested Route Framework (Planning Template)',
      itineraryDisclaimer:
        'This multi-day sequence is a non-binding planning template. Confirm local park hours, boat schedules, and weather advisories before departure.',
      travelInfoHeading: 'Essential Access & Conservation Information',
      accessHub: 'Primary Gateway Hub',
      localTransit: 'Local Transit & Connections',
      conservationStatus: 'Conservation & Protected Status',
      terrainNotes: 'Terrain & Physical Conditions',
      entryFeeNote: 'Official Permits & Fees',
      galleryHeading: 'Verified Photography Gallery',
      mapHeading: 'Geographic Location & Landmarks',
      relatedHeading: 'Related Destinations',
      referencesHeading: 'External Reference Sources',
    },
    map: {
      eyebrow: 'Interactive OpenStreetMap Explorer',
      title: 'Global & Archipelago Cartography',
      subtitle:
        'Inspect verified geographic coordinates across Indonesia, East Asia, Northern Europe, and the Andes. Click any marker or attraction pin to explore.',
      searchPlaceholder: 'Filter map pins by name or country...',
      showAttractions: 'Show Nearby Attraction Pins',
      flyToAll: 'Reset Global View',
      openDetail: 'Open Destination Guide',
    },
    planner: {
      eyebrow: 'Interactive Itinerary & Cost Workspace',
      title: 'Trip Planner & Cost Estimator',
      subtitle:
        'Organize custom trip dates, build day-by-day itineraries with up/down reordering, and calculate personal cost estimates without automatic price assumptions.',
      newTripHeading: 'Create New Trip',
      myTripsHeading: 'Saved Trips',
      tripTitleLabel: 'Trip Title',
      destinationLabel: 'Destination',
      startDateLabel: 'Start Date',
      endDateLabel: 'End Date',
      travelersLabel: 'Travelers',
      notesLabel: 'Trip Notes',
      createTripBtn: 'Create Trip Plan',
      itineraryHeading: 'Day-by-Day Itinerary Builder',
      addActivityBtn: 'Add Activity',
      budgetHeading: 'Trip Cost Estimator (User-Entered)',
      budgetDisclaimer:
        'Estimate Only: Arunika Explorer does not invent or guarantee live airfare, hotel rates, or operator fees. Enter your own researched estimates below.',
      addExpenseBtn: 'Add Expense Item',
      totalEstimated: 'Total Estimated Cost',
      noTripsTitle: 'No saved trips yet',
      noTripsDesc:
        'Create your first custom trip on the left or click "Add to Trip" on any destination guide.',
    },
    dashboard: {
      welcomeGuest: 'Welcome, Guest Explorer',
      welcomeUser: 'Welcome back',
      overviewTab: 'Overview',
      tripsTab: 'My Trips',
      favoritesTab: 'Saved Destinations',
      mapTab: 'Map View',
      settingsTab: 'Account & Mode',
      currentTrips: 'Current Trips',
      upcomingTrips: 'Upcoming Trips',
      pastTrips: 'Past Trips',
      popularDestinations: 'Featured Destinations',
      quickCreate: 'Quick Trip Setup',
      authHeading: 'Explorer Account & Persistence',
      signIn: 'Sign In',
      signUp: 'Create Account',
      resetPassword: 'Send Password Reset Email',
      signOut: 'Sign Out',
    },
    help: {
      eyebrow: 'Arunika Explorer Support & Documentation',
      title: 'Help Center',
      subtitle:
        'Find honest documentation on trip planning, verified destination data, interactive maps, Guest Mode vs. Supabase accounts, or submit a support ticket.',
      searchPlaceholder: 'Search help questions, topics, or troubleshooting guides...',
      popularTitle: 'Popular Questions',
      categoriesTitle: 'Browse by Help Category',
      faqTitle: 'Frequently Asked Questions',
      guidesTitle: 'Platform Guides',
      contactTitle: 'Submit a Support Ticket',
      ticketsTitle: 'Your Support Tickets',
      helpful: 'Helpful',
      notHelpful: 'Not helpful',
      submitTicketBtn: 'Submit Support Ticket',
      replyPlaceholder: 'Add a follow-up note or update to this ticket...',
      sendReplyBtn: 'Post Follow-Up',
    },
    notFound: {
      eyebrow: 'Page Not Found · 404',
      title: 'Uncharted Coordinates',
      subtitle:
        'The route or destination page you requested does not exist in our verified directory.',
      backHome: 'Return to Homepage',
      backExplore: 'Explore Destinations',
    },
  },
  id: {
    nav: {
      explore: 'JELAJAHI',
      map: 'PETA',
      planner: 'RENCANA',
      journal: 'JURNAL',
      help: 'BANTUAN',
      dashboard: 'DASBOR',
      home: 'BERANDA',
      closeMenu: 'Tutup menu navigasi',
      openMenu: 'Buka menu navigasi',
      languageLabel: 'Bahasa',
    },
    common: {
      informationUnavailable: 'Informasi tidak tersedia',
      saveFavorite: 'Simpan Favorit',
      savedFavorite: 'Tersimpan',
      addToTrip: 'Tambah ke Rencana',
      viewDestination: 'Detail Destinasi',
      backToExplore: 'Kembali ke Jelajahi',
      backToHome: 'Kembali ke Beranda',
      planningOnlyBadge: 'Hanya ruang perencanaan — bukan reservasi aktif',
      estimateOnlyBadge: 'Hanya Perkiraan — Berdasarkan nilai yang Anda masukkan sendiri',
      guestModeNotice:
        'Mode Tamu aktif: rencana perjalanan, destinasi favorit, dan tiket bantuan tersimpan di browser Anda.',
      verifiedSourceLabel: 'Sumber Referensi',
      lastVerifiedLabel: 'Terakhir Diverifikasi',
    },
    hero: {
      eyebrow: 'Wayag, Raja Ampat · Kepulauan Indonesia & Destinasi Dunia',
      title: 'Petualangan Melampaui Batas Biasa',
      subtitle:
        'Temukan destinasi autentik dengan data geografis terverifikasi, peta interaktif, dan perencana perjalanan yang cermat melintasi Nusantara dan dunia.',
      ctaPrimary: 'JELAJAHI DESTINASI',
      ctaSecondary: 'RENCANAKAN PERJALANAN',
      scrollLabel: 'Gulir',
    },
    explore: {
      eyebrow: 'Direktori Destinasi Terverifikasi',
      title: 'Jelajahi Destinasi',
      subtitle:
        'Telusuri kawasan laut, dataran tinggi vulkanik, dan situs warisan budaya nyata—saring menurut wilayah, kategori bentang alam, atau musim kunjungan.',
      searchPlaceholder: 'Cari destinasi, negara, wilayah, atau aktivitas...',
      regionLabel: 'Wilayah',
      categoryLabel: 'Kategori',
      sortLabel: 'Urutkan',
      gridView: 'Kotak',
      listView: 'Daftar',
      loadMore: 'Muat Destinasi Lainnya',
      resetFilters: 'Atur Ulang Filter',
      noResultsTitle: 'Tidak ada destinasi yang cocok',
      noResultsDesc:
        'Sesuaikan kata kunci, wilayah, atau kategori lanskap untuk melihat destinasi terverifikasi.',
    },
    detail: {
      overviewHeading: 'Gambaran Destinasi',
      attractionsHeading: 'Daya Tarik & Aktivitas Lapangan',
      itineraryHeading: 'Kerangka Rute Saran (Templat Perencanaan)',
      itineraryDisclaimer:
        'Urutan harian ini merupakan templat perencanaan dan bukan jadwal tetap. Konfirmasikan jam taman nasional, jadwal kapal, dan cuaca sebelum berangkat.',
      travelInfoHeading: 'Informasi Akses & Konservasi',
      accessHub: 'Bandara / Gerbang Utama',
      localTransit: 'Transportasi Lokal',
      conservationStatus: 'Status Konservasi & Perlindungan',
      terrainNotes: 'Kondisi Medan & Fisik',
      entryFeeNote: 'Izin Resmi & Biaya Masuk',
      galleryHeading: 'Galeri Foto Terverifikasi',
      mapHeading: 'Lokasi Geografis & Titik Penting',
      relatedHeading: 'Destinasi Terkait',
      referencesHeading: 'Sumber Referensi Eksternal',
    },
    map: {
      eyebrow: 'Penjelajah Peta OpenStreetMap Interaktif',
      title: 'Kartografi Nusantara & Global',
      subtitle:
        'Tinjau koordinat geografis nyata di Indonesia, Asia Timur, Eropa Utara, dan Pegunungan Andes. Klik penanda mana saja untuk membaca detail destinasi.',
      searchPlaceholder: 'Saring penanda peta berdasarkan nama atau negara...',
      showAttractions: 'Tampilkan Titik Daya Tarik Terdekat',
      flyToAll: 'Atur Ulang Tampilan Global',
      openDetail: 'Buka Panduan Destinasi',
    },
    planner: {
      eyebrow: 'Ruang Rencana Perjalanan & Estimasi Biaya',
      title: 'Perencana Perjalanan & Estimator Biaya',
      subtitle:
        'Atur tanggal perjalanan, susun rencana harian dengan urutan yang dapat diubah, dan hitung perkiraan biaya berdasarkan angka Anda sendiri.',
      newTripHeading: 'Buat Rencana Baru',
      myTripsHeading: 'Daftar Perjalanan Tersimpan',
      tripTitleLabel: 'Judul Perjalanan',
      destinationLabel: 'Destinasi',
      startDateLabel: 'Tanggal Berangkat',
      endDateLabel: 'Tanggal Pulang',
      travelersLabel: 'Jumlah Pelancong',
      notesLabel: 'Catatan Perjalanan',
      createTripBtn: 'Buat Rencana Perjalanan',
      itineraryHeading: 'Penyusun Rencana Harian',
      addActivityBtn: 'Tambah Aktivitas',
      budgetHeading: 'Estimator Biaya Perjalanan (Input Pengguna)',
      budgetDisclaimer:
        'Hanya Perkiraan: Arunika Explorer tidak mengarang tarif tiket pesawat, hotel, atau pemandu. Masukkan hasil riset biaya Anda di bawah ini.',
      addExpenseBtn: 'Tambah Pos Biaya',
      totalEstimated: 'Total Perkiraan Biaya',
      noTripsTitle: 'Belum ada perjalanan tersimpan',
      noTripsDesc:
        'Buat perjalanan pertama Anda di panel kiri atau klik "Tambah ke Rencana" pada halaman destinasi.',
    },
    dashboard: {
      welcomeGuest: 'Selamat Datang, Pelancong Tamu',
      welcomeUser: 'Selamat datang kembali',
      overviewTab: 'Ringkasan',
      tripsTab: 'Perjalanan Saya',
      favoritesTab: 'Destinasi Favorit',
      mapTab: 'Tampilan Peta',
      settingsTab: 'Akun & Mode',
      currentTrips: 'Sedang Berlangsung',
      upcomingTrips: 'Akan Datang',
      pastTrips: 'Perjalanan Lalu',
      popularDestinations: 'Destinasi Unggulan',
      quickCreate: 'Buat Rencana Cepat',
      authHeading: 'Akun Pelancong & Penyimpanan',
      signIn: 'Masuk',
      signUp: 'Buat Akun',
      resetPassword: 'Kirim Email Atur Ulang Sandi',
      signOut: 'Keluar',
    },
    help: {
      eyebrow: 'Dukungan & Dokumentasi Arunika Explorer',
      title: 'Pusat Bantuan',
      subtitle:
        'Temukan dokumentasi jujur mengenai perencanaan perjalanan, data destinasi terverifikasi, peta interaktif, Mode Tamu vs. akun Supabase, atau kirim tiket bantuan.',
      searchPlaceholder: 'Cari pertanyaan, topik, atau panduan bantuan...',
      popularTitle: 'Pertanyaan Populer',
      categoriesTitle: 'Telusuri Menurut Kategori Bantuan',
      faqTitle: 'Pertanyaan yang Sering Diajukan',
      guidesTitle: 'Panduan Platform',
      contactTitle: 'Kirim Tiket Bantuan',
      ticketsTitle: 'Tiket Bantuan Anda',
      helpful: 'Membantu',
      notHelpful: 'Tidak membantu',
      submitTicketBtn: 'Kirim Tiket Bantuan',
      replyPlaceholder: 'Tambahkan catatan tindak lanjut untuk tiket ini...',
      sendReplyBtn: 'Kirim Balasan',
    },
    notFound: {
      eyebrow: 'Halaman Tidak Ditemukan · 404',
      title: 'Koordinat Tidak Terdaftar',
      subtitle:
        'Halaman atau destinasi yang Anda tuju tidak ditemukan di direktori terverifikasi kami.',
      backHome: 'Kembali ke Beranda',
      backExplore: 'Jelajahi Destinasi',
    },
  },
};
