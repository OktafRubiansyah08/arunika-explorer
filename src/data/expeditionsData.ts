import type {
  Destination,
  DestinationRegion,
  ExpeditionCategory,
  ExperienceItem,
  JournalArticle,
  PhotoAsset,
} from '../types/expedition';

export const PHOTO_ASSETS: Record<string, PhotoAsset> = {
  rajaAmpatWayag: {
    src: '/assets/images/raja-ampat-wajag-clean.jpg',
    alt: 'Limestone karst islets surrounded by turquoise lagoons in Wayag, Raja Ampat, West Papua',
    caption: 'Wayag karst archipelago and turquoise lagoons, Raja Ampat',
    photographer: 'Abdulahdwi',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Wajag_island,_raja_ampat.jpg',
  },
  rajaAmpatPiaynemo: {
    src: '/assets/images/raja-ampat-piaynemo.jpg',
    alt: 'Panoramic view of Piaynemo karst islands and coral lagoons in Raja Ampat',
    caption: 'Piaynemo lookout overlooking Raja Ampat lagoons',
    photographer: 'Irma Ade',
    license: 'CC BY-SA 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Piaynemo_Island,_Raja_Ampat,_West_Papua,_Indonesia.jpg',
  },
  rajaAmpatReef: {
    src: '/assets/images/raja-ampat-piaynemo-clean.jpg',
    alt: 'Coral waters surrounding Piaynemo limestone archipelago in Raja Ampat',
    caption: 'Protected Piaynemo karst channels, Raja Ampat',
    photographer: 'Rizalubun',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pulau_Piaynemo,_Raja_Ampat.jpg',
  },
  komodoPadar: {
    src: '/assets/images/komodo-padar.jpg',
    alt: 'Three crescent bays and rugged hills of Padar Island in Komodo National Park',
    caption: 'Padar Island viewpoint overlooking three bays, Komodo National Park',
    photographer: 'James Mamoto',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Padar_Island,_Komodo.jpg',
  },
  komodoDragon: {
    src: '/assets/images/komodo-dragon.jpg',
    alt: 'Wild Komodo dragon (Varanus komodoensis) walking along a coral shoreline in Komodo National Park',
    caption: 'Komodo dragon along the coastal shore of Komodo National Park',
    photographer: 'Adhi Rachdian',
    license: 'CC BY 2.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Komodo_dragon_at_Komodo_National_Park.jpg',
  },
  komodoPadarBay: {
    src: '/assets/images/komodo-padar-bay.jpg',
    alt: 'Green savanna hills and turquoise bays of Padar Island in East Nusa Tenggara',
    caption: 'Wet-season savanna ridge on Padar Island, Komodo National Park',
    photographer: 'AsdarMunandar',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pulau_Padar.jpg',
  },
  baliJatiluwih: {
    src: '/assets/images/bali-jatiluwih.jpg',
    alt: 'UNESCO-recognized Subak terraced rice fields in Jatiluwih, Tabanan Regency, Bali',
    caption: 'Jatiluwih terraced rice fields in Tabanan Regency, Bali',
    photographer: 'Globe-trotter',
    license: 'CC BY-SA 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Rice_terraces_in_Jatiluwih,_Tabanan_Regency,_Bali,_Indonesia.jpg',
  },
  baliSidemen: {
    src: '/assets/images/bali-sidemen.jpg',
    alt: 'Traditional irrigation canal and green rice fields in Sidemen valley, East Bali',
    caption: 'Sidemen valley irrigation channels and terraces, Karangasem, Bali',
    photographer: 'Adimelali Bali',
    license: 'CC BY-SA 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:RICE_TERRACE_OF_SIDEMEN_EAST_BALI.jpg',
  },
  nusaPenidaKelingking: {
    src: '/assets/images/nusa-penida-kelingking.jpg',
    alt: 'Limestone headland and turquoise cove of Kelingking Beach, Nusa Penida',
    caption: 'Kelingking limestone headland and cove, Nusa Penida',
    photographer: 'Chainwit.',
    license: 'CC BY 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Kelingking_Beach_(T-Rex_Bay)_of_Nusa_Penida,_Bali_(2025)_-_img_08.jpg',
  },
  nusaPenidaCliffs: {
    src: '/assets/images/nusa-penida-cliffs.jpg',
    alt: 'Aerial cliffside view of Kelingking Bay and offshore sea stack in Nusa Penida',
    caption: 'Offshore sea stack and sheer limestone walls of Nusa Penida',
    photographer: 'Chainwit.',
    license: 'CC BY 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Kelingking_Beach_(T-Rex_Bay)_of_Nusa_Penida,_Bali_(2025)_-_img_09.jpg',
  },
  bromoSunrise: {
    src: '/assets/images/bromo-sunrise.jpg',
    alt: 'Mount Bromo, Mount Batok, and erupting Mount Semeru rising above morning mist in East Java',
    caption: 'Mount Bromo, Mount Batok, and Mount Semeru at sunrise in Tengger caldera',
    photographer: 'Thomas Hirsch',
    license: 'CC BY-SA 3.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Mount_Bromo_at_sunrise,_showing_its_volcanoes_and_Mount_Semeru_(background).jpg',
  },
  wakatobiBeach: {
    src: '/assets/images/wakatobi-beach.jpg',
    alt: 'Curving white sand spit, leaning palms, and dive boat in Wakatobi National Park',
    caption: 'White sand shoreline and dive vessel in Wakatobi archipelago',
    photographer: 'Jenny from Taipei',
    license: 'CC BY 2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Wakatobi_beach_2006.jpg',
  },
  wakatobiSeascape: {
    src: '/assets/images/wakatobi-seascape.jpg',
    alt: 'Vibrant soft corals and schools of reef fish in Wakatobi Marine National Park',
    caption: 'Soft coral formations and reef fish in Wakatobi National Park',
    photographer: 'Fakhrizal Setiawan',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Wakatobi_seascape_01.jpg',
  },
  wakatobiReef: {
    src: '/assets/images/wakatobi-reef.jpg',
    alt: 'Coral wall teeming with tropical fish in Wakatobi, Southeast Sulawesi',
    caption: 'Protected coral wall along Wakatobi outer reef',
    photographer: 'Craig D',
    license: 'CC BY-SA 2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Wakatobi-188.jpg',
  },
  kyotoFushimiInari: {
    src: '/assets/images/kyoto-fushimi-inari.jpg',
    alt: 'Vermilion torii gates winding along the wooded mountain trail of Fushimi Inari Taisha in Kyoto, Japan',
    caption: 'Vermilion Senbon Torii gates at Fushimi Inari Taisha, Kyoto',
    photographer: 'Ben & Gab',
    license: 'CC BY 2.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Fushimi_Inari_Taisha_Shrine,_Kyoto_(30173750748).jpg',
  },
  kyotoArashiyama: {
    src: '/assets/images/kyoto-arashiyama.jpg',
    alt: 'Tall green bamboo stalks lining a tranquil stone path in Arashiyama Bamboo Grove, Kyoto',
    caption: 'Arashiyama Bamboo Grove pathway in western Kyoto, Japan',
    photographer: 'Basile Morin',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bamboo_Forest,_Arashiyama,_Kyoto,_Japan.jpg',
  },
  kyotoKiyomizu: {
    src: '/assets/images/kyoto-kiyomizu.jpg',
    alt: 'Wooden stage of Kiyomizu-dera temple overlooking autumn hillsides in eastern Kyoto',
    caption: 'Kiyomizu-dera wooden veranda overlooking Kyoto',
    photographer: 'Don Ramey Logan',
    license: 'CC BY 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Kiyomizu-dera,_Kyoto_Japan_by_Don_Ramey_Logan.jpg',
  },
  lofotenReine: {
    src: '/assets/images/lofoten-reine.jpg',
    alt: 'Dramatic granite peaks rising behind Reinefjord and red rorbuer cabins in Reine, Lofoten Islands, Norway',
    caption: 'Reine village beneath steep granite peaks in Lofoten archipelago, Norway',
    photographer: 'Clemensfranz',
    license: 'CC BY-SA 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Reine_Lofoten.jpg',
  },
  lofotenHarbor: {
    src: '/assets/images/lofoten-harbor.jpg',
    alt: 'Traditional coastal fishing buildings along the clear fjord harbor in Reine, Lofoten Islands',
    caption: 'Coastal harbor and granite peaks of Reine, Moskenesøy, Lofoten',
    photographer: 'Jörg Hempel',
    license: 'CC BY-SA 2.0 de',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Reine_i_Lofoten_LC0148.jpg',
  },
  machuPicchuMorning: {
    src: '/assets/images/machu-picchu-morning.jpg',
    alt: 'Stone terraces and agricultural sectors of the 15th-century Inca citadel at Machu Picchu beneath Huayna Picchu',
    caption: 'Inca stone citadel and Huayna Picchu peak in Cusco Region, Peru',
    photographer: 'Pedro Szekely',
    license: 'CC BY-SA 2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Machu_Picchu,_Peru.jpg',
  },
  machuPicchuMist: {
    src: '/assets/images/machu-picchu-mist.jpg',
    alt: 'Morning cloud mist drifting across the Andes mountain ridge framing Machu Picchu ruins',
    caption: 'Early morning mist rising around the Machu Picchu Historic Sanctuary',
    photographer: 'Harald Johnsen',
    license: 'CC BY-SA 3.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Early_Morning_Machu_Picchu_(181624843).jpeg',
  },
};

export const HERO_PHOTO: PhotoAsset = PHOTO_ASSETS.rajaAmpatWayag;

export const EXPEDITION_CATEGORIES: ExpeditionCategory[] = [
  'All',
  'Marine & Reef',
  'Volcanic & Highland',
  'Island & Wildlife',
  'Cultural & Heritage',
];

export const DESTINATION_REGIONS: DestinationRegion[] = [
  'All',
  'Indonesia Archipelago',
  'East Asia',
  'Northern Europe',
  'South America',
];

export const DESTINATIONS: Destination[] = [
  {
    id: 'raja-ampat',
    slug: 'raja-ampat',
    name: 'Raja Ampat',
    province: 'Southwest Papua',
    country: 'Indonesia',
    region: 'Indonesia Archipelago',
    actualLocation: 'Raja Ampat Regency, Four Kings Archipelago',
    coordinates: '00°14′ S · 130°31′ E',
    numericCoords: [-0.2333, 130.5167],
    category: 'Marine & Reef',
    bestVisitingPeriod: 'October – April',
    seasonNotes:
      'Calmest seas and highest underwater visibility generally occur during the northwest monsoon transition from October through April.',
    shortDescription:
      'Karst island mazes in Wayag and Piaynemo set within the global epicenter of coral biodiversity.',
    fullOverview:
      'Located off the northwest tip of Bird’s Head Peninsula, Raja Ampat encompasses more than 1,500 small islands, cays, and shoals surrounding Waigeo, Batanta, Salawati, and Misool. Marine surveys record roughly 75% of known coral species within this protected seascape.',
    activities: [
      'Wayag and Piaynemo karst viewpoint climbs',
      'Snorkeling and scuba diving across Dampier Strait and Misool',
      'Sea kayaking through sheltered limestone lagoons',
      'Early-morning birdwatching for Wilson’s and Red birds-of-paradise on Waigeo',
    ],
    nearbyAttractions: [
      {
        id: 'raja-piaynemo',
        name: 'Piaynemo Karst Viewpoint',
        kind: 'Natural Viewpoint',
        coordinates: [-0.5624, 130.2708],
        summary: 'Wooden boardwalk viewpoint overlooking emerald karst lagoons in central Raja Ampat.',
      },
      {
        id: 'raja-wayag',
        name: 'Wayag Lagoon',
        kind: 'Marine Sanctuary',
        coordinates: [0.1686, 130.0369],
        summary: 'Remote northern cluster of steep limestone islets and sheltered coral lagoons.',
      },
      {
        id: 'raja-waisai',
        name: 'Waisai Maritime Gateway',
        kind: 'Port & Regency Capital',
        coordinates: [-0.4278, 130.8211],
        summary: 'Primary ferry arrival port on Waigeo Island connecting from Sorong.',
      },
    ],
    suggestedItinerary: [
      {
        day: 1,
        title: 'Arrival in Sorong & Crossing to Waigeo',
        activities: [
          'Arrive at Domine Eduard Osok Airport (SOQ) in Sorong',
          'Transfer to Sorong Harbor for fast ferry crossing to Waisai',
          'Obtain Raja Ampat Marine Park entry tag and settle on Waigeo',
        ],
      },
      {
        day: 2,
        title: 'Dampier Strait Reefs & Island Villages',
        activities: [
          'Morning house-reef snorkel across Dampier Strait coral gardens',
          'Afternoon community visit to Yenbuba or Arborek Pier',
        ],
      },
      {
        day: 3,
        title: 'Piaynemo Karst Lagoon Exploration',
        activities: [
          'Ascend Piaynemo viewpoint steps for sunrise over the limestone basin',
          'Explore Melissa’s Garden reef and calm sheltered lagoons',
        ],
      },
      {
        day: 4,
        title: 'Return Crossing & Departure',
        activities: [
          'Early birdwatching walk for Wilson’s bird-of-paradise habitat on Waigeo',
          'Afternoon ferry return to Sorong for onward flight',
        ],
      },
    ],
    travelInfo: {
      accessHub: 'Domine Eduard Osok Airport (SOQ) in Sorong, West Papua',
      localTransit: 'Twice-daily public fast ferry or private speedboat from Sorong to Waisai (approx. 2 hours)',
      conservationStatus: 'Raja Ampat Marine Protected Area Network (BLUD UPTD KKPD)',
      terrainNotes: 'Steep limestone karst islands, tidal lagoons, and coral reefs',
      entryFeeNote:
        'Regional Marine Park entry tag required by Raja Ampat regency authorities (confirm current fee before departure).',
    },
    sourceVerification: {
      sourceName: 'UNESCO World Heritage Tentative List & Wikimedia Commons',
      lastVerified: '2026-12-16',
    },
    referenceLinks: [
      {
        label: 'UNESCO World Heritage Tentative List — Raja Ampat',
        url: 'https://whc.unesco.org/en/tentativelists/2003/',
      },
      {
        label: 'Wikipedia — Raja Ampat Islands',
        url: 'https://en.wikipedia.org/wiki/Raja_Ampat_Islands',
      },
    ],
    relatedIds: ['wakatobi', 'komodo'],
    image: PHOTO_ASSETS.rajaAmpatWayag,
    gallery: [
      PHOTO_ASSETS.rajaAmpatWayag,
      PHOTO_ASSETS.rajaAmpatPiaynemo,
      PHOTO_ASSETS.rajaAmpatReef,
    ],
  },
  {
    id: 'komodo',
    slug: 'komodo',
    name: 'Komodo National Park',
    province: 'East Nusa Tenggara',
    country: 'Indonesia',
    region: 'Indonesia Archipelago',
    actualLocation: 'West Manggarai Regency (Komodo, Rinca & Padar Islands)',
    coordinates: '08°32′ S · 119°29′ E',
    numericCoords: [-8.5276, 119.4833],
    category: 'Island & Wildlife',
    bestVisitingPeriod: 'April – November',
    seasonNotes:
      'Dry season months from April to November offer clearer ridge trails and calmer Flores Sea crossings.',
    shortDescription:
      'Volcanic savanna islands, Padar’s crescent bays, and the natural habitat of Varanus komodoensis.',
    fullOverview:
      'Inscribed as a UNESCO World Heritage Site in 1991, Komodo National Park spans three major volcanic islands—Komodo, Rinca, and Padar—alongside dozens of smaller islets. Its dry savanna hills meet nutrient-rich tidal channels connecting the Flores and Savu Seas.',
    activities: [
      'Park-ranger guided walks on Komodo and Rinca Islands',
      'Sunrise ridge hike on Padar Island overlooking its three crescent bays',
      'Snorkeling coral-tinted beaches such as Pantai Merah (Pink Beach)',
      'Drift diving at Batu Bolong and Karang Makassar (Manta Point)',
    ],
    nearbyAttractions: [
      {
        id: 'komodo-padar',
        name: 'Padar Island Viewpoint',
        kind: 'Volcanic Ridge',
        coordinates: [-8.6472, 119.5611],
        summary: 'Steep stepped trail revealing three curving bays of contrasting volcanic and coral sand.',
      },
      {
        id: 'komodo-loh-liang',
        name: 'Loh Liang Ranger Station',
        kind: 'Wildlife Reserve',
        coordinates: [-8.5872, 119.4975],
        summary: 'Official Komodo Island trailhead for ranger-escorted Varanus komodoensis observation.',
      },
      {
        id: 'komodo-labuan-bajo',
        name: 'Labuan Bajo Harbor',
        kind: 'Gateway Port',
        coordinates: [-8.4964, 119.8877],
        summary: 'Coastal town on western Flores serving as departure port for liveaboards and day boats.',
      },
    ],
    suggestedItinerary: [
      {
        day: 1,
        title: 'Arrival in Labuan Bajo & Kelor Crossing',
        activities: [
          'Arrive at Komodo International Airport (LBJ) in Labuan Bajo',
          'Afternoon embarkation toward Kelor Island and Kalong mangrove anchorage',
        ],
      },
      {
        day: 2,
        title: 'Padar Sunrise, Pink Beach & Loh Liang',
        activities: [
          'Pre-dawn ridge walk up Padar Island overlook',
          'Ranger-guided wildlife walk at Loh Liang on Komodo Island',
          'Afternoon snorkel off Pantai Merah coral shoals',
        ],
      },
      {
        day: 3,
        title: 'Karang Makassar & Return to Flores',
        activities: [
          'Morning current drift snorkel over Karang Makassar seagrass channels',
          'Afternoon harbor return to Labuan Bajo',
        ],
      },
    ],
    travelInfo: {
      accessHub: 'Komodo International Airport (LBJ) in Labuan Bajo, West Flores',
      localTransit: 'Licensed wooden phinisi vessels or speedboats departing Labuan Bajo marina',
      conservationStatus: 'UNESCO World Heritage Site & Biosphere Reserve',
      terrainNotes: 'Dry volcanic savanna ridges, coral beaches, and strong strait currents',
      entryFeeNote:
        'National Park entrance, ranger guide, and marine conservation permits apply via official park counters.',
    },
    sourceVerification: {
      sourceName: 'UNESCO World Heritage Centre (List 609)',
      lastVerified: '2026-12-16',
    },
    referenceLinks: [
      {
        label: 'UNESCO World Heritage — Komodo National Park',
        url: 'https://whc.unesco.org/en/list/609/',
      },
      {
        label: 'Wikipedia — Komodo National Park',
        url: 'https://en.wikipedia.org/wiki/Komodo_National_Park',
      },
    ],
    relatedIds: ['nusa-penida', 'raja-ampat'],
    image: PHOTO_ASSETS.komodoPadar,
    gallery: [
      PHOTO_ASSETS.komodoPadar,
      PHOTO_ASSETS.komodoDragon,
      PHOTO_ASSETS.komodoPadarBay,
    ],
  },
  {
    id: 'bali',
    slug: 'bali',
    name: 'Bali',
    province: 'Bali',
    country: 'Indonesia',
    region: 'Indonesia Archipelago',
    actualLocation: 'Jatiluwih (Tabanan) & Sidemen Valley (Karangasem)',
    coordinates: '08°22′ S · 115°08′ E',
    numericCoords: [-8.3686, 115.1319],
    category: 'Cultural & Heritage',
    bestVisitingPeriod: 'May – September',
    seasonNotes:
      'The southeast dry monsoon brings lower humidity and crisp morning visibility around Bali’s central volcanic ridges.',
    shortDescription:
      'UNESCO-protected Subak terraced valleys, mountain water temples, and quiet eastern foothills.',
    fullOverview:
      'Inland Bali preserves a centuries-old agricultural landscape governed by the Subak cooperative irrigation system, inscribed as a UNESCO World Heritage Site in 2012. Jatiluwih on the slopes of Mount Batukaru and Sidemen below Mount Agung offer serene highland walking routes.',
    activities: [
      'Guided walks through Jatiluwih UNESCO Subak rice terraces',
      'Valley footpath trekking and traditional weaving visits in Sidemen',
      'Highland volcanic lake exploration around Beratan and Tamblingan',
      'Visits to historic water temples and terraced gardens',
    ],
    nearbyAttractions: [
      {
        id: 'bali-jatiluwih-pin',
        name: 'Jatiluwih Rice Terraces',
        kind: 'UNESCO Cultural Landscape',
        coordinates: [-8.3686, 115.1319],
        summary: 'Over 600 hectares of contoured paddies watered by the Subak cooperative canal system.',
      },
      {
        id: 'bali-sidemen-pin',
        name: 'Sidemen Valley',
        kind: 'Highland Valley',
        coordinates: [-8.4833, 115.4461],
        summary: 'Quiet eastern Karangasem river valley framing terraced slopes beneath Mount Agung.',
      },
      {
        id: 'bali-beratan-pin',
        name: 'Pura Ulun Danu Beratan',
        kind: 'Water Temple',
        coordinates: [-8.2752, 115.1668],
        summary: '17th-century Shaivite lakeside temple complex situated along Lake Beratan in Bedugul.',
      },
    ],
    suggestedItinerary: [
      {
        day: 1,
        title: 'Jatiluwih Subak Foothills',
        activities: [
          'Overland drive north from Denpasar to Tabanan highlands',
          'Guided morning walk along marked Jatiluwih Subak footpath loops',
        ],
      },
      {
        day: 2,
        title: 'Bedugul Crater Lakes & Northern Ridges',
        activities: [
          'Morning visit to Lake Beratan and Lake Tamblingan forested rim',
          'Cross-island scenic transfer toward eastern Karangasem',
        ],
      },
      {
        day: 3,
        title: 'Sidemen Irrigation Channels & Village Crafts',
        activities: [
          'Early valley trail walk across bamboo suspension bridges and rice terraces',
          'Visit local endek and songket weaving artisans in Sidemen',
        ],
      },
    ],
    travelInfo: {
      accessHub: 'I Gusti Ngurah Rai International Airport (DPS) in Denpasar',
      localTransit: 'Private driver or rented vehicle from Denpasar/Ubud (~90 min to Jatiluwih or Sidemen)',
      conservationStatus: 'UNESCO Cultural Landscape of Bali Province (Subak System)',
      terrainNotes: 'Terraced volcanic foothills, river gorges, and mountain slopes',
      entryFeeNote:
        'Modest regional village preservation fee collected at Jatiluwih and municipal temple gates.',
    },
    sourceVerification: {
      sourceName: 'UNESCO World Heritage Centre (List 1194)',
      lastVerified: '2026-12-16',
    },
    referenceLinks: [
      {
        label: 'UNESCO World Heritage — Cultural Landscape of Bali Province',
        url: 'https://whc.unesco.org/en/list/1194/',
      },
      {
        label: 'Wikipedia — Subak Irrigation System',
        url: 'https://en.wikipedia.org/wiki/Subak_(irrigation)',
      },
    ],
    relatedIds: ['nusa-penida', 'bromo'],
    image: PHOTO_ASSETS.baliJatiluwih,
    gallery: [PHOTO_ASSETS.baliJatiluwih, PHOTO_ASSETS.baliSidemen],
  },
  {
    id: 'nusa-penida',
    slug: 'nusa-penida',
    name: 'Nusa Penida',
    province: 'Bali',
    country: 'Indonesia',
    region: 'Indonesia Archipelago',
    actualLocation: 'Klungkung Regency, Southeast of Mainland Bali',
    coordinates: '08°44′ S · 115°33′ E',
    numericCoords: [-8.7278, 115.5444],
    category: 'Island & Wildlife',
    bestVisitingPeriod: 'May – October',
    seasonNotes:
      'Dry season brings gentler Badung Strait crossings and seasonal oceanic mola-mola sightings from July to October.',
    shortDescription:
      'Towering coastal limestone headlands, Kelingking Bay, and deep-water manta ray habitats.',
    fullOverview:
      'Separated from mainland Bali by the deep Badung Strait, Nusa Penida is ringed by dramatic white limestone cliffs plunging into the Indian Ocean. Its southern bays host reef manta cleaning stations while coastal trails trace headlands like Kelingking and Diamond Beach.',
    activities: [
      'Cliffside coastal walks at Kelingking Headland and Peguyangan',
      'Snorkeling and diving at Manta Point and Crystal Bay',
      'Exploring eastern sea arches and limestone coves',
      'Crossing to neighboring Nusa Lembongan mangrove channels',
    ],
    nearbyAttractions: [
      {
        id: 'penida-kelingking',
        name: 'Kelingking Headland',
        kind: 'Coastal Limestone Cliff',
        coordinates: [-8.751, 115.4744],
        summary: 'Iconic headland ridge descending above secluded sandy cove on the southwest coast.',
      },
      {
        id: 'penida-crystal-bay',
        name: 'Crystal Bay',
        kind: 'Diving & Snorkeling Cove',
        coordinates: [-8.7167, 115.4586],
        summary: 'Sheltered western bay gateway to offshore drift sites and seasonal pelagic visibility.',
      },
      {
        id: 'penida-diamond',
        name: 'Diamond Beach',
        kind: 'Eastern Cliff Bay',
        coordinates: [-8.7746, 115.6199],
        summary: 'Carved limestone cliff stairway descending to eastern sea stacks and turquoise surge.',
      },
    ],
    suggestedItinerary: [
      {
        day: 1,
        title: 'Badung Strait Crossing & Western Cliffs',
        activities: [
          'Morning fast boat departure from Sanur Harbor to Banjar Nyuh',
          'Cliff overlook walk along Kelingking ridge and Angel’s Billabong',
        ],
      },
      {
        day: 2,
        title: 'Southern Marine Protected Area & Eastern Coast',
        activities: [
          'Guided morning snorkel excursion near Manta Bay / Crystal Bay when swell permits',
          'Afternoon scenic drive east toward Diamond Beach headland before return ferry',
        ],
      },
    ],
    travelInfo: {
      accessHub: 'Sanur Harbor, Bali (40-minute fast boat crossing from mainland)',
      localTransit: 'Chartered local car with experienced island driver recommended due to steep narrow roads',
      conservationStatus: 'Nusa Penida Marine Protected Area',
      terrainNotes: 'Steep limestone cliffs, narrow coastal roads, and exposed southern swells',
      entryFeeNote:
        'Klungkung Regency tourist levy and local headland parking contributions apply on arrival.',
    },
    sourceVerification: {
      sourceName: 'Wikimedia Commons & Indonesian Marine Conservation Registry',
      lastVerified: '2026-12-16',
    },
    referenceLinks: [
      {
        label: 'Wikipedia — Nusa Penida',
        url: 'https://en.wikipedia.org/wiki/Nusa_Penida',
      },
    ],
    relatedIds: ['bali', 'komodo'],
    image: PHOTO_ASSETS.nusaPenidaKelingking,
    gallery: [
      PHOTO_ASSETS.nusaPenidaKelingking,
      PHOTO_ASSETS.nusaPenidaCliffs,
      PHOTO_ASSETS.baliSidemen,
    ],
  },
  {
    id: 'bromo',
    slug: 'bromo',
    name: 'Mount Bromo',
    province: 'East Java',
    country: 'Indonesia',
    region: 'Indonesia Archipelago',
    actualLocation: 'Bromo Tengger Semeru National Park, East Java',
    coordinates: '07°57′ S · 112°57′ E',
    numericCoords: [-7.9425, 112.953],
    category: 'Volcanic & Highland',
    bestVisitingPeriod: 'May – October',
    seasonNotes:
      'Dry-season dawns typically provide clear views across the Tengger caldera and Mount Semeru.',
    shortDescription:
      'An active volcanic crater rising out of the Tengger Sea of Sand beneath Mount Semeru.',
    fullOverview:
      'Mount Bromo sits inside the vast Tengger volcanic caldera in Bromo Tengger Semeru National Park, flanked by the fluted cone of Mount Batok and Java’s highest peak, Mount Semeru. At daybreak, temperature inversions often fill the caldera basin with drifting mist.',
    activities: [
      'Sunrise viewing from Mount Penanjakan or King Kong Hill rim ridges',
      'Crossing the Segara Wedi (Sea of Sand) volcanic plain',
      'Ascending the stairway to Mount Bromo’s crater rim',
      'Exploring surrounding Tenggerese highland villages and savanna',
    ],
    nearbyAttractions: [
      {
        id: 'bromo-penanjakan',
        name: 'Mount Penanjakan Viewpoint',
        kind: 'Caldera Rim Viewpoint',
        coordinates: [-7.9125, 112.9508],
        summary: 'High western rim lookout (~2,770m) overlooking Mount Bromo, Mount Batok, and Semeru.',
      },
      {
        id: 'bromo-sea-of-sand',
        name: 'Segara Wedi (Sea of Sand)',
        kind: 'Volcanic Ash Plain',
        coordinates: [-7.9467, 112.9447],
        summary: 'Protected Tengger caldera floor traversed on foot or park-authorized 4WD routes.',
      },
    ],
    suggestedItinerary: [
      {
        day: 1,
        title: 'Ascent to Cemoro Lawang Caldera Edge',
        activities: [
          'Overland transfer from Surabaya or Malang to Tosari / Cemoro Lawang',
          'Afternoon acclimatization along the caldera rim overlooking Segara Wedi',
        ],
      },
      {
        day: 2,
        title: 'Penanjakan Sunrise & Crater Rim Walk',
        activities: [
          '03:30 4WD departure to Mount Penanjakan sunrise ridge',
          'Cross the Sea of Sand to Pura Luhur Poten and ascend Bromo crater stairs',
        ],
      },
    ],
    travelInfo: {
      accessHub: 'Juanda International Airport (SUB) Surabaya or Abdul Rachman Saleh (MLG) Malang',
      localTransit: 'Registered Tengger 4WD jeep vehicles operating within the caldera zone',
      conservationStatus: 'Bromo Tengger Semeru National Park & UNESCO Biosphere Reserve',
      terrainNotes: 'High-altitude volcanic ash plain (~2,100–2,770m); pre-dawn cold (~5–10°C)',
      entryFeeNote:
        'Information unavailable for uniform live pricing — online national park e-ticketing required by BBTN BTS.',
    },
    sourceVerification: {
      sourceName: 'UNESCO Man and the Biosphere Reserve Registry',
      lastVerified: '2026-12-16',
    },
    referenceLinks: [
      {
        label: 'UNESCO Biosphere Reserve — Bromo Tengger Semeru-Arjuno',
        url: 'https://en.unesco.org/biosphere/aspac/bromo-tengger-semeru-arjuno',
      },
      {
        label: 'Wikipedia — Mount Bromo',
        url: 'https://en.wikipedia.org/wiki/Mount_Bromo',
      },
    ],
    relatedIds: ['bali', 'komodo'],
    image: PHOTO_ASSETS.bromoSunrise,
    gallery: [PHOTO_ASSETS.bromoSunrise, PHOTO_ASSETS.baliJatiluwih],
  },
  {
    id: 'wakatobi',
    slug: 'wakatobi',
    name: 'Wakatobi',
    province: 'Southeast Sulawesi',
    country: 'Indonesia',
    region: 'Indonesia Archipelago',
    actualLocation: 'Wakatobi Regency (Wangi-Wangi, Kaledupa, Tomia & Binongko)',
    coordinates: '05°19′ S · 123°35′ E',
    numericCoords: [-5.3167, 123.5833],
    category: 'Marine & Reef',
    bestVisitingPeriod: 'March – December',
    seasonNotes:
      'Diving and calm reef conditions are favorable across much of the year, with peak visibility often between March–May and September–December.',
    shortDescription:
      'Remote Coral Triangle barrier reefs, white sandbars, and maritime communities in Southeast Sulawesi.',
    fullOverview:
      'Named after its four principal islands—Wangi-Wangi, Kaledupa, Tomia, and Binongko—Wakatobi National Park covers 1.39 million hectares of marine biosphere. Its steep reef drop-offs, seagrass beds, and atolls support dense coral cover and traditional Bajau seafaring villages.',
    activities: [
      'Wall diving and house-reef snorkeling off Tomia and Hoga Islands',
      'Visiting Bajau stilt communities in Sampela and Mola',
      'Coastal exploration along tidal white-sand bars',
      'Guided reef ecology sessions with local marine conservation teams',
    ],
    nearbyAttractions: [
      {
        id: 'wakatobi-hoga',
        name: 'Hoga Island Reef Reserve',
        kind: 'Coral Research Atoll',
        coordinates: [-5.475, 123.76],
        summary: 'Research island off Kaledupa surrounded by fringing coral gardens and mangrove flats.',
      },
      {
        id: 'wakatobi-tomia',
        name: 'Tomia Wall Drop-offs',
        kind: 'Pelagic Dive Zone',
        coordinates: [-5.7583, 123.925],
        summary: 'Steep outer barrier reef walls famed for clear Banda Sea currents.',
      },
    ],
    suggestedItinerary: [
      {
        day: 1,
        title: 'Matahora Arrival & Mola Village',
        activities: [
          'Arrive at Matahora Airport (WNI) on Wangi-Wangi Island',
          'Late-afternoon cultural walk through Bajo Mola sea-faring settlement',
        ],
      },
      {
        day: 2,
        title: 'Kaledupa Crossing & Hoga Reef',
        activities: [
          'Morning wooden boat crossing to Kaledupa and Hoga Island',
          'Afternoon house-reef snorkeling across sheltered seagrass & coral slopes',
        ],
      },
      {
        day: 3,
        title: 'Outer Reef Walls & Return',
        activities: [
          'Guided morning wall dive or reef drift session',
          'Evening return transfer to Wangi-Wangi harbor',
        ],
      },
    ],
    travelInfo: {
      accessHub: 'Matahora Airport (WNI) on Wangi-Wangi Island via Makassar or Kendari',
      localTransit: 'Inter-island public wooden ferries and charter speedboats linking Kaledupa and Tomia',
      conservationStatus: 'Wakatobi National Park & UNESCO Biosphere Reserve',
      terrainNotes: 'Coral atolls, limestone coastlines, and deep pelagic reef walls',
      entryFeeNote: 'Wakatobi National Park entrance fees apply via regency marine conservation counters.',
    },
    sourceVerification: {
      sourceName: 'UNESCO Man and the Biosphere Programme',
      lastVerified: '2026-12-16',
    },
    referenceLinks: [
      {
        label: 'UNESCO Biosphere Reserve — Wakatobi',
        url: 'https://en.unesco.org/biosphere/aspac/wakatobi',
      },
      {
        label: 'Wikipedia — Wakatobi National Park',
        url: 'https://en.wikipedia.org/wiki/Wakatobi_National_Park',
      },
    ],
    relatedIds: ['raja-ampat', 'komodo'],
    image: PHOTO_ASSETS.wakatobiBeach,
    gallery: [
      PHOTO_ASSETS.wakatobiBeach,
      PHOTO_ASSETS.wakatobiSeascape,
      PHOTO_ASSETS.wakatobiReef,
    ],
  },
  {
    id: 'kyoto',
    slug: 'kyoto',
    name: 'Kyoto',
    province: 'Kyoto Prefecture',
    country: 'Japan',
    region: 'East Asia',
    actualLocation: 'Kyoto Basin, Kansai Region, Honshu',
    coordinates: '35°01′ N · 135°46′ E',
    numericCoords: [35.0116, 135.7681],
    category: 'Cultural & Heritage',
    bestVisitingPeriod: 'March – May & October – November',
    seasonNotes:
      'Spring cherry blossoms (late March–April) and autumn maple foliage (mid-November) deliver mild walking weather across temple districts.',
    shortDescription:
      'Former imperial capital of Japan preserving 17 UNESCO historic monuments, bamboo groves, and hillside shrines.',
    fullOverview:
      'Serving as Japan’s imperial capital for over a millennium from 794 to 1868, Kyoto retains extraordinary wooden temples, Shinto shrines, and traditional machiya townhouses nestled along the wooded eastern and western foothills.',
    activities: [
      'Early-morning walk beneath the torii gates of Fushimi Inari Taisha',
      'Exploring Arashiyama Bamboo Grove and Tenryu-ji Zen garden',
      'Walking historic Higashiyama lanes from Kiyomizu-dera to Yasaka',
      'Strolling along the Philosopher’s Path beside canal-side temples',
    ],
    nearbyAttractions: [
      {
        id: 'kyoto-fushimi',
        name: 'Fushimi Inari Taisha',
        kind: 'Mountain Shinto Shrine',
        coordinates: [34.9671, 135.7727],
        summary: 'Head shrine of Inari with thousands of vermilion torii gates winding up Mount Inari.',
      },
      {
        id: 'kyoto-arashiyama-pin',
        name: 'Arashiyama Bamboo Grove',
        kind: 'Natural Cultural Walkway',
        coordinates: [35.0168, 135.6713],
        summary: 'Scenic western Kyoto district bordering the Katsura River and Tenryu-ji.',
      },
      {
        id: 'kyoto-kiyomizu-pin',
        name: 'Kiyomizu-dera',
        kind: 'UNESCO Buddhist Temple',
        coordinates: [34.9949, 135.785],
        summary: 'Founded in 778 CE, famous for its wooden veranda cantilevered over eastern Kyoto.',
      },
    ],
    suggestedItinerary: [
      {
        day: 1,
        title: 'Southern & Eastern Higashiyama Temples',
        activities: [
          'Dawn hike through lower Fushimi Inari torii trails (24-hour open grounds)',
          'Afternoon walk along Ninenzaka & Sannenzaka up to Kiyomizu-dera',
        ],
      },
      {
        day: 2,
        title: 'Arashiyama Western Foothills',
        activities: [
          'JR Sagano train to Arashiyama for early Bamboo Grove walk',
          'Afternoon Zen garden visit at Tenryu-ji and Katsura riverside',
        ],
      },
    ],
    travelInfo: {
      accessHub: 'Kansai International Airport (KIX) via JR Haruka Limited Express (~75 minutes to Kyoto Station)',
      localTransit: 'Integrated IC card municipal subways, JR local lines, Keihan Railway, and municipal buses',
      conservationStatus: 'UNESCO World Heritage — Historic Monuments of Ancient Kyoto (List 688)',
      terrainNotes: 'Walkable river basin surrounded by forested temple slopes',
      entryFeeNote:
        'Shrine grounds like Fushimi Inari are open freely; individual temple halls carry posted municipal admission fees.',
    },
    sourceVerification: {
      sourceName: 'UNESCO World Heritage Centre (List 688) & Wikimedia Commons',
      lastVerified: '2026-12-16',
    },
    referenceLinks: [
      {
        label: 'UNESCO World Heritage — Historic Monuments of Ancient Kyoto',
        url: 'https://whc.unesco.org/en/list/688/',
      },
      {
        label: 'Wikipedia — Kyoto',
        url: 'https://en.wikipedia.org/wiki/Kyoto',
      },
    ],
    relatedIds: ['bali', 'lofoten'],
    image: PHOTO_ASSETS.kyotoFushimiInari,
    gallery: [
      PHOTO_ASSETS.kyotoFushimiInari,
      PHOTO_ASSETS.kyotoArashiyama,
      PHOTO_ASSETS.kyotoKiyomizu,
    ],
  },
  {
    id: 'lofoten',
    slug: 'lofoten',
    name: 'Lofoten Islands',
    province: 'Nordland',
    country: 'Norway',
    region: 'Northern Europe',
    actualLocation: 'Reine & Moskenesøy, Norwegian Arctic Archipelago',
    coordinates: '67°56′ N · 13°05′ E',
    numericCoords: [67.9325, 13.0886],
    category: 'Marine & Reef',
    bestVisitingPeriod: 'June – September & February – March',
    seasonNotes:
      'Midnight sun hiking and sea kayaking dominate June–August, while winter skrei cod fisheries and northern lights peak February–March.',
    shortDescription:
      'Arctic granite peaks plunging straight into cobalt fjords, traditional red rorbuer harbors, and Arctic waters.',
    fullOverview:
      'Draped across the Norwegian Sea north of the Arctic Circle, the Lofoten archipelago combines sharp alpine granite spires with sheltered harbors, white coral sand coves, and centuries of Atlantic cod-fishing heritage centered around villages like Reine and Nusfjord.',
    activities: [
      'Sea kayaking through Reinefjord beneath granite peaks',
      'Alpine ridge hiking on Reinebringen (weather & trail-season permitting)',
      'Exploring historic timber rorbuer fishing harbors in Nusfjord',
      'Observing seasonal winter cod-drying racks and Arctic wildlife',
    ],
    nearbyAttractions: [
      {
        id: 'lofoten-reine-harbor',
        name: 'Reine Harbor & Reinefjord',
        kind: 'Arctic Fjord Village',
        coordinates: [67.9325, 13.0886],
        summary: 'Moskenesøy harbor framed by Olstinden and steep coastal granite walls.',
      },
      {
        id: 'lofoten-sakrisoy',
        name: 'Sakrisøy Island',
        kind: 'Historic Harbor',
        coordinates: [67.9419, 13.1069],
        summary: 'Tiny island hamlet connected along the E10 scenic archipelago highway.',
      },
      {
        id: 'lofoten-nusfjord',
        name: 'Nusfjord Fishing Village',
        kind: 'Preserved Heritage Harbor',
        coordinates: [68.0339, 13.3469],
        summary: 'One of Norway’s oldest preserved coastal cod-fishing settlements.',
      },
    ],
    suggestedItinerary: [
      {
        day: 1,
        title: 'Ferry Across Vestfjorden & Reine Arrival',
        activities: [
          'Arrive via Bodø ferry to Moskenes or Svolvær Airport',
          'Afternoon drive along scenic Route E10 to Reine harbor',
        ],
      },
      {
        day: 2,
        title: 'Reinefjord Sea Kayaking & Coastal Peaks',
        activities: [
          'Guided cold-water sea kayaking inside sheltered Reinefjord',
          'Afternoon visit to historic Nusfjord waterfront',
        ],
      },
    ],
    travelInfo: {
      accessHub: 'Leknes Airport (LKN), Svolvær Airport (SVJ), or Bodø car ferry to Moskenes',
      localTransit: 'National Tourist Route E10 connecting islands by bridges and undersea tunnels',
      conservationStatus: 'Moskenesøy & Austnesfjorden scenic coastal zones',
      terrainNotes: 'Exposed Arctic coastal weather; rapid wind shifts and steep granite ridge trails',
      entryFeeNote:
        'Norway’s Allemannsretten grants open trail access; historic museum sites such as Nusfjord charge local maintenance entry.',
    },
    sourceVerification: {
      sourceName: 'The Guardian Travel Archive & Wikimedia Commons',
      lastVerified: '2026-12-16',
    },
    referenceLinks: [
      {
        label: 'Wikipedia — Lofoten Archipelago',
        url: 'https://en.wikipedia.org/wiki/Lofoten',
      },
    ],
    relatedIds: ['raja-ampat', 'machu-picchu'],
    image: PHOTO_ASSETS.lofotenReine,
    gallery: [PHOTO_ASSETS.lofotenReine, PHOTO_ASSETS.lofotenHarbor],
  },
  {
    id: 'machu-picchu',
    slug: 'machu-picchu',
    name: 'Machu Picchu',
    province: 'Cusco Region',
    country: 'Peru',
    region: 'South America',
    actualLocation: 'Urubamba Province, Cordillera Oriental, Southern Peru',
    coordinates: '13°10′ S · 72°33′ W',
    numericCoords: [-13.1631, -72.545],
    category: 'Volcanic & Highland',
    bestVisitingPeriod: 'May – September',
    seasonNotes:
      'Andean dry season from May through September brings clearer morning skies above the Urubamba gorge and safer high-pass trails.',
    shortDescription:
      '15th-century Inca citadel perched along a dramatic cloud-forest mountain ridge above the Urubamba River.',
    fullOverview:
      'Built in the mid-15th century at roughly 2,430 meters elevation, the Historic Sanctuary of Machu Picchu integrates dry-stone astronomical shrines, agricultural terraces, and subterranean drainage amidst sub-tropical Andean cloud forest.',
    activities: [
      'Guided circuit walking inside the Machu Picchu archaeological citadel',
      'Gradual altitude acclimatization in Sacred Valley villages like Ollantaytambo',
      'Hiking licensed multi-day or alternative Sacred Valley community routes',
      'Cloud-forest birdwatching along the Urubamba Valley corridor',
    ],
    nearbyAttractions: [
      {
        id: 'mp-citadel',
        name: 'Machu Picchu Citadel',
        kind: 'UNESCO World Heritage Site',
        coordinates: [-13.1631, -72.545],
        summary: 'Core Inca stone sanctuary featuring the Temple of the Sun and Intihuatana sector.',
      },
      {
        id: 'mp-aguas-calientes',
        name: 'Aguas Calientes (Machu Picchu Pueblo)',
        kind: 'Rail Terminus Valley',
        coordinates: [-13.1547, -72.5253],
        summary: 'Pedestrian valley town below the sanctuary linking trains to shuttle buses.',
      },
      {
        id: 'mp-ollantaytambo',
        name: 'Ollantaytambo',
        kind: 'Sacred Valley Heritage Town',
        coordinates: [-13.2586, -72.2631],
        summary: 'Preserved Inca street-grid town and fortress serving as the primary Sacred Valley railhead.',
      },
    ],
    suggestedItinerary: [
      {
        day: 1,
        title: 'Cusco to Sacred Valley Acclimatization',
        activities: [
          'Arrive in Cusco (CUZ) and descend directly to lower-altitude Urubamba / Ollantaytambo (~2,792m)',
          'Walk Ollantaytambo’s original Inca stone canal lanes',
        ],
      },
      {
        day: 2,
        title: 'Rail Journey to Aguas Calientes',
        activities: [
          'Morning scenic rail departure alongside the Urubamba River gorge',
          'Afternoon cloud-forest orientation in Aguas Calientes',
        ],
      },
      {
        day: 3,
        title: 'Timed Sanctuary Circuit Entry',
        activities: [
          'Early shuttle bus ascent for timed-circuit entry into Machu Picchu',
          'Afternoon return train back to Ollantaytambo',
        ],
      },
    ],
    travelInfo: {
      accessHub: 'Alejandro Velasco Astete Airport (CUZ) Cusco, followed by Sacred Valley rail to Aguas Calientes',
      localTransit: 'PeruRail / Inca Rail train services from Ollantaytambo or Poroy; official Consettur shuttle up Hiram Bingham road',
      conservationStatus: 'UNESCO Mixed World Heritage Site — Historic Sanctuary of Machu Picchu (List 274)',
      terrainNotes: 'High Andean elevation (2,430m at citadel; 3,399m in Cusco) with steep stone steps and humid mist',
      entryFeeNote:
        'Strict government-regulated timed-circuit tickets required in advance via official Ministry of Culture Peru portal.',
    },
    sourceVerification: {
      sourceName: 'UNESCO World Heritage Centre (List 274) & Wikimedia Commons',
      lastVerified: '2026-12-16',
    },
    referenceLinks: [
      {
        label: 'UNESCO World Heritage — Historic Sanctuary of Machu Picchu',
        url: 'https://whc.unesco.org/en/list/274/',
      },
      {
        label: 'Wikipedia — Machu Picchu',
        url: 'https://en.wikipedia.org/wiki/Machu_Picchu',
      },
    ],
    relatedIds: ['bromo', 'kyoto'],
    image: PHOTO_ASSETS.machuPicchuMorning,
    gallery: [PHOTO_ASSETS.machuPicchuMorning, PHOTO_ASSETS.machuPicchuMist],
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    index: '01.',
    title: 'Unhurried Presence',
    description:
      'Journeys are timed to tides, monsoons, and mountain light—arriving thoughtfully at remote places rather than rushing between checklists.',
  },
  {
    index: '02.',
    title: 'Ecological Stewardship',
    description:
      'Every guide prioritizes protected marine sanctuaries, regulated UNESCO circuits, and local park ranger protocols.',
  },
  {
    index: '03.',
    title: 'Verified Real-World Truthfulness',
    description:
      'Coordinates, photographs, conservation dispatches, and transit routes come exclusively from real geographic and editorial sources.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'island-exploration',
    title: 'Island Exploration',
    subtitle: 'Archipelagos & Ridge Trails',
    description:
      'Traverse dramatic island headlands across Padar Island and Nusa Penida where volcanic ridges meet deep ocean channels.',
    linkedCategory: 'Island & Wildlife',
    image: PHOTO_ASSETS.komodoPadar,
  },
  {
    id: 'ocean-adventures',
    title: 'Ocean Adventures',
    subtitle: 'Coral Triangle & Arctic Fjords',
    description:
      'Navigate sheltered barrier reefs in Raja Ampat and Wakatobi alongside granite fjord waters across Lofoten.',
    linkedCategory: 'Marine & Reef',
    image: PHOTO_ASSETS.wakatobiSeascape,
  },
  {
    id: 'cultural-discovery',
    title: 'Cultural Discovery',
    subtitle: 'Subak Valleys & Imperial Kyoto',
    description:
      'Walk UNESCO-listed rice terraces in Bali and preserved temple footpaths across historic eastern Kyoto.',
    linkedCategory: 'Cultural & Heritage',
    image: PHOTO_ASSETS.kyotoFushimiInari,
  },
  {
    id: 'highland-frontiers',
    title: 'Volcanic & Highland',
    subtitle: 'Calderas & Andean Ridges',
    description:
      'Witness dawn mist across Mount Bromo’s Sea of Sand or ascend Peru’s Urubamba gorge to Machu Picchu.',
    linkedCategory: 'Volcanic & Highland',
    image: PHOTO_ASSETS.machuPicchuMorning,
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'mongabay-raja-ampat-conservation',
    slug: 'mongabay-raja-ampat-conservation',
    title: 'Nickel Mining Threatens Raja Ampat Ecosystems, Communities & Conservation',
    category: 'Environmental Journalism',
    date: 'October 16, 2025',
    readTime: 'External Report',
    author: 'Basten Gokkon',
    publisher: 'Mongabay',
    externalUrl:
      'https://news.mongabay.com/2025/10/nickel-mining-threatens-raja-ampat-ecosystems-communities-conservation-report/',
    isExternalDispatch: true,
    featured: true,
    excerpt:
      'Conservation investigations published by Mongabay detail why protecting the Bird’s Head Seascape—widely documented as containing roughly 75% of known coral species—remains critical for West Papua’s Indigenous communities and reef resilience.',
    paragraphs: [
      'Summary of Published Report: Mongabay environment correspondent Basten Gokkon covers collaborative findings from conservation watchdogs examining coastal mining concessions near Raja Ampat’s fragile island ecosystems in Southwest Papua.',
      'Why It Matters for Travelers: Responsible expedition planning in Raja Ampat relies on understanding local Marine Protected Area regulations, supporting community-led homestays and licensed marine park governance, and respecting ecological buffer zones.',
      'Read the full original investigation and ongoing coverage directly at Mongabay using the verified publisher link below.',
    ],
    image: PHOTO_ASSETS.rajaAmpatWayag,
    relatedDestinationIds: ['raja-ampat', 'wakatobi'],
  },
  {
    id: 'guardian-machu-picchu-alternative',
    slug: 'guardian-machu-picchu-alternative',
    title: 'The Alternative Machu Picchu: Hiking to Find the Real Lost World of the Incas',
    category: 'Published Travel Feature',
    date: 'June 15, 2024',
    readTime: 'External Feature',
    author: 'The Guardian Travel Desk',
    publisher: 'The Guardian',
    externalUrl:
      'https://www.theguardian.com/travel/article/2024/jun/15/alternative-machu-picchu-hike-to-real-lost-world-of-incas-south-america-ccaccaccollo',
    isExternalDispatch: true,
    excerpt:
      'Published by The Guardian, this Andean travel dispatch explores community-led cooperatives in the Sacred Valley—such as Ccaccaccollo weavers—offering sustainable alternatives to overcrowded Inca Trail corridors.',
    paragraphs: [
      'Summary of Published Article: Travelers ascending toward Machu Picchu can spend unhurried days across Peru’s Sacred Valley, supporting Indigenous community cooperatives while gradually acclimatizing to high altitude.',
      'Geographic Context: Combining Ollantaytambo’s living Inca stone channels with official timed sanctuary circuits protects fragile cloud-forest stonework while enriching local highland economies.',
      'Read the complete published piece directly at The Guardian via the verified source link below.',
    ],
    image: PHOTO_ASSETS.machuPicchuMorning,
    relatedDestinationIds: ['machu-picchu'],
  },
  {
    id: 'guardian-lofoten-kayaking',
    slug: 'guardian-lofoten-kayaking',
    title: 'Arctic Adventure: Kayaking in Viking Country Across Norway’s Lofoten Islands',
    category: 'Published Travel Feature',
    date: 'April 17, 2023',
    readTime: 'External Feature',
    author: 'Richard Waters',
    publisher: 'The Guardian',
    externalUrl:
      'https://www.theguardian.com/travel/2023/apr/17/arctic-adventure-kayaking-lofoten-islands-norway',
    isExternalDispatch: true,
    excerpt:
      'Writing for The Guardian, Richard Waters chronicles paddling past Lofoten’s sawtooth granite peaks, ghost-white coral sand coves, and red wooden rorbuer fishers’ cabins.',
    paragraphs: [
      'Summary of Published Article: Exploring Nordland’s Lofoten archipelago at water level reveals sheltered Arctic fjords, steep alpine walls rising behind Reine, and enduring winter cod-fishing traditions.',
      'Access Note: Visitors traveling from Bodø or Svolvær should prepare for rapid North Atlantic coastal wind changes and follow local cold-water kayaking safety protocols.',
      'Read the full dispatch by Richard Waters at The Guardian using the verified link below.',
    ],
    image: PHOTO_ASSETS.lofotenReine,
    relatedDestinationIds: ['lofoten', 'raja-ampat'],
  },
  {
    id: 'guardian-kyoto-dispersed-stay',
    slug: 'guardian-kyoto-dispersed-stay',
    title: 'Neighborhood Immersion: Japan’s Dispersed Architecture in Historic Kyoto',
    category: 'Published Travel Feature',
    date: 'October 18, 2018',
    readTime: 'External Feature',
    author: 'Antonia Wilson',
    publisher: 'The Guardian',
    externalUrl:
      'https://www.theguardian.com/travel/2018/oct/18/japan-first-dispersed-hotel-opens-kyoto-enso-ango-local-life',
    isExternalDispatch: true,
    excerpt:
      'Reported by Antonia Wilson in The Guardian, Kyoto’s dispersed hospitality model distributes small restored townhouses across walkable neighborhoods to connect travelers with neighborhood crafts and quiet temple lanes.',
    paragraphs: [
      'Summary of Published Article: Rather than isolating guests in large high-rise complexes, distributed neighborhood stays weave visitors directly into everyday street life across central Kyoto.',
      'Planning Tip: Early-morning visits to Fushimi Inari Taisha or Arashiyama reduce crowding around Japan’s UNESCO-listed heritage landmarks.',
      'Access the original Guardian article via the verified external link below.',
    ],
    image: PHOTO_ASSETS.kyotoArashiyama,
    relatedDestinationIds: ['kyoto', 'bali'],
  },
  {
    id: 'komodo-unesco-heritage-guide',
    slug: 'komodo-unesco-heritage-guide',
    title: 'Komodo National Park: Ranger Stewardship Across Padar, Rinca & Komodo',
    category: 'Verified Field Guide',
    date: 'Updated December 2026',
    readTime: '4 min guide',
    author: 'Arunika Editorial Reference (UNESCO List 609)',
    publisher: 'Arunika Reference Guide',
    externalUrl: 'https://whc.unesco.org/en/list/609/',
    isExternalDispatch: false,
    excerpt:
      'Factual overview of Komodo National Park’s volcanic island geography, ranger escort requirements, and seasonal sea conditions connecting the Flores and Savu Seas.',
    paragraphs: [
      'Inscribed on the UNESCO World Heritage List in 1991, Komodo National Park protects one of the last natural habitats of Varanus komodoensis across volcanic savanna islands in East Nusa Tenggara.',
      'All terrestrial walks inside Komodo and Rinca sanctuaries require an accompanying licensed national park ranger to maintain safe observation distances along dry coastal trails.',
    ],
    image: PHOTO_ASSETS.komodoDragon,
    relatedDestinationIds: ['komodo', 'nusa-penida'],
  },
  {
    id: 'bromo-tengger-caldera-guide',
    slug: 'bromo-tengger-caldera-guide',
    title: 'Tengger Caldera & Bali Subak: Highland Reference Notes',
    category: 'Verified Field Guide',
    date: 'Updated December 2026',
    readTime: '4 min guide',
    author: 'Arunika Editorial Reference (UNESCO Biosphere & List 1194)',
    publisher: 'Arunika Reference Guide',
    externalUrl: 'https://whc.unesco.org/en/list/1194/',
    isExternalDispatch: false,
    excerpt:
      'Geographical reference notes on East Java’s Mount Bromo caldera microclimate and Bali’s cooperative Subak highland water-temple landscape.',
    paragraphs: [
      'East Java’s Tengger caldera pairs high-altitude dawn temperature inversions (~2,100–2,770m) with sweeping volcanic ash plains stretching between Mount Batok, Mount Bromo, and Mount Semeru.',
      'Across the Bali Strait, UNESCO-recognized Subak terraces in Jatiluwih preserve cooperative irrigation engineering linking mountain water temples to terraced paddies.',
    ],
    image: PHOTO_ASSETS.bromoSunrise,
    relatedDestinationIds: ['bromo', 'bali'],
  },
];
