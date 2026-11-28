import type { Lang } from './site';

export type CategoryId = 'mancing' | 'camping' | 'kelontong' | 'minuman';

export interface ProductLocaleCopy {
  name: string;
  shortDesc: string;
  fullDesc: string;
  imageAlt: string;
}

export interface ProductItem {
  id: string;
  category: CategoryId;
  image: string;
  isFeatured?: boolean;
  isAdultOnly?: boolean;
  copy: Record<Lang, ProductLocaleCopy>;
}

/**
 * Katalog 12 produk resmi dari acuan_project.md.
 * Item #1–#5 dan #9–#12 menggunakan foto asli Warung Buk Jero (format WebP teroptimasi).
 * Item #6–#8 (Camping) memakai foto stok bebas lisensi (lihat public/images/CREDITS.md)
 * sampai foto close-up produk asli tersedia.
 */
export const CATALOG_PRODUCTS: ProductItem[] = [
  {
    id: 'timus-umpan-pancing',
    category: 'mancing',
    image: '/images/products/timus-umpan.webp',
    isFeatured: true,
    copy: {
      id: {
        name: 'Timus & Umpan Pancing Khas Warung Buk Jero',
        shortDesc:
          'Umpan pancing andalan khas Warung Buk Jero seperti timus serta pilihan umpan dan pelet untuk memancing di kawasan Danau Buyan, Beratan, Tamblingan, dan Desa Pancasari.',
        fullDesc:
          'Camilan sekaligus umpan pancing timus hangat khas Warung Buk Jero yang telah dikenal dan digemari para pemancing serta pengunjung di kawasan Danau Buyan, Beratan, Tamblingan, dan Desa Pancasari. Praktis dan siap digunakan langsung di spot memancing.',
        imageAlt: 'Foto asli tumpukan timus dan umpan pancing khas Warung Buk Jero Danau Buyan',
      },
      en: {
        name: 'Signature Timus & Fishing Bait',
        shortDesc:
          'Warung Buk Jero’s signature warm timus bait and local fishing bait selections for Lake Buyan, Beratan, Tamblingan, and Pancasari.',
        fullDesc:
          'Our signature warm timus—popular both as a local snack and trusted fishing bait among anglers at Lake Buyan, Lake Beratan, Lake Tamblingan, and Pancasari Village. Practical and ready to use right at the lakeside spot.',
        imageAlt: 'Real photo of Warung Buk Jero signature timus and fishing bait packs',
      },
    },
  },
  {
    id: 'pelet-pakan-ikan',
    category: 'mancing',
    image: '/images/products/pelet-ikan.webp',
    copy: {
      id: {
        name: 'Pelet & Pakan Ikan',
        shortDesc:
          'Berbagai pilihan pelet dan pakan ikan untuk kebutuhan memancing di sekitar Danau Buyan, Beratan, dan Tamblingan.',
        fullDesc:
          'Tersedia berbagai jenis pelet dan pakan ikan yang diracik maupun kemasan siap pakai untuk mendukung aktivitas memancing Anda di perairan Danau Buyan, Beratan, Tamblingan, dan sekitarnya.',
        imageAlt: 'Foto asli kemasan pelet dan pakan ikan untuk memancing di Danau Buyan',
      },
      en: {
        name: 'Fish Pellets & Groundbait',
        shortDesc:
          'Various fish pellets and bait blends suited for freshwater fishing around Lake Buyan, Beratan, and Tamblingan.',
        fullDesc:
          'Available in custom-mixed and ready-to-use packs to support your fishing sessions across Lake Buyan, Lake Beratan, Lake Tamblingan, and nearby highland waters.',
        imageAlt: 'Real photo of fish pellet and fishing bait bags at Warung Buk Jero',
      },
    },
  },
  {
    id: 'alat-pancing',
    category: 'mancing',
    image: '/images/products/alat-pancing.webp',
    copy: {
      id: {
        name: 'Alat Pancing',
        shortDesc:
          'Perlengkapan alat pancing praktis siap pakai untuk spot mancing di Danau Buyan, Beratan, Tamblingan, dan Pancasari.',
        fullDesc:
          'Perlengkapan alat pancing praktis dan siap pakai untuk memancing di kawasan Danau Buyan, Beratan, Tamblingan, dan Desa Pancasari. Tersedia berbagai kebutuhan dasar memancing untuk pemula maupun pemancing rutin, mulai dari joran, senar, kail, pelampung, hingga perlengkapan pendukung lainnya. Praktis langsung dibawa ke spot mancing dengan kualitas terpercaya dan harga bersahabat.',
        imageAlt: 'Foto asli etalase kail, pelampung, dan perlengkapan alat pancing Warung Buk Jero',
      },
      en: {
        name: 'Fishing Tackle & Gear',
        shortDesc:
          'Ready-to-use fishing equipment for spots around Lake Buyan, Beratan, Tamblingan, and Pancasari.',
        fullDesc:
          'Practical fishing tackle for beginners and regular anglers alike—covering rods, fishing lines, hooks, floats, and essential accessories. Reliable quality at friendly prices, ready to take straight to the lake.',
        imageAlt: 'Real photo of fishing hooks, floats, and tackle display at Warung Buk Jero',
      },
    },
  },
  {
    id: 'pemberat-baton',
    category: 'mancing',
    image: '/images/products/pemberat-baton.webp',
    copy: {
      id: {
        name: 'Pemberat / Baton',
        shortDesc:
          'Pemberat atau baton pancing praktis untuk membantu menstabilkan umpan dan mempermudah lemparan saat memancing di Danau Buyan, Beratan, Tamblingan, dan Pancasari.',
        fullDesc:
          'Pemberat atau baton pancing praktis untuk membantu menenggelamkan rangkaian pancing, menjaga posisi umpan tetap stabil di kedalaman air, dan mempermudah lemparan saat memancing di kawasan Danau Buyan, Beratan, Tamblingan, serta Desa Pancasari. Cocok untuk melengkapi perlengkapan pancing harian maupun sesi memancing santai di tepi danau.',
        imageAlt: 'Foto asli aneka ukuran pemberat dan baton pancing di etalase Warung Buk Jero',
      },
      en: {
        name: 'Fishing Sinkers / Weights',
        shortDesc:
          'Practical fishing weights to stabilize bait depth and improve casting distance on Lake Buyan, Beratan, and Tamblingan.',
        fullDesc:
          'Reliable fishing sinkers designed to keep your rig steady at your target water depth and make casting easier along Lake Buyan, Lake Beratan, Lake Tamblingan, and Pancasari.',
        imageAlt: 'Real photo of assorted fishing sinkers and weights at Warung Buk Jero',
      },
    },
  },
  {
    id: 'bubu-jaring-tempat-ikan',
    category: 'mancing',
    image: '/images/products/bubu-jaring.webp',
    copy: {
      id: {
        name: 'Bubu / Jaring / Tempat Ikan',
        shortDesc:
          'Bubu, jaring, dan tempat ikan praktis untuk membantu menampung serta menjaga hasil tangkapan saat memancing di Danau Buyan, Beratan, Tamblingan, dan Pancasari.',
        fullDesc:
          'Perlengkapan pendukung memancing berupa bubu, jaring, dan tempat ikan yang praktis untuk membantu menangkap maupun menampung hasil pancingan agar tetap aman dan segar selama beraktivitas di kawasan Danau Buyan, Beratan, Tamblingan, serta Desa Pancasari. Cocok dibawa untuk sesi memancing harian maupun camping santai di tepi danau.',
        imageAlt: 'Foto asli bubu, jaring, dan tempat ikan tergantung di Warung Buk Jero',
      },
      en: {
        name: 'Fish Traps, Nets & Keepnets',
        shortDesc:
          'Practical traps, landing nets, and fish baskets to hold your catch safely and fresh during lakeside fishing.',
        fullDesc:
          'Essential supporting gear including fish traps (bubu), nets, and keepnets to keep your catch secure and fresh throughout day trips or lakeside camping around Buyan, Beratan, and Tamblingan.',
        imageAlt: 'Real photo of fishing nets and keepnets at Warung Buk Jero',
      },
    },
  },
  {
    id: 'gas-portable',
    category: 'camping',
    image: '/images/products/gas-portable.webp',
    isFeatured: true,
    copy: {
      id: {
        name: 'Gas Portable',
        shortDesc:
          'Tabung gas portable praktis siap pakai untuk kompor camping, memasak, dan menghangatkan makanan saat berkemah di kawasan Danau Buyan, Beratan, Tamblingan, dan Pancasari.',
        fullDesc:
          'Lengkapi kebutuhan memasak Anda di alam terbuka dengan Gas Portable praktis dari Warung Buk Jero. Cocok untuk berbagai jenis kompor portable saat camping atau piknik keluarga di sekitar Danau Buyan, Beratan, Tamblingan, dan Desa Pancasari. Praktis, mudah dipasang, dan siap menemani momen santai Anda di udara dingin pegunungan.',
        imageAlt: 'Foto tabung gas portable butane untuk kompor camping di Warung Buk Jero',
      },
      en: {
        name: 'Portable Gas Canisters',
        shortDesc:
          'Ready-to-use butane gas canisters for portable camping stoves, cooking, and hot drinks around Lake Buyan and Pancasari.',
        fullDesc:
          'Keep your outdoor meals and hot coffee going with easy-to-fit portable gas canisters compatible with standard camp stoves—ideal for cool highland mornings and camping around Lake Buyan, Beratan, and Tamblingan.',
        imageAlt: 'Photo of a portable butane gas canister for camping stoves',
      },
    },
  },
  {
    id: 'alat-panggang',
    category: 'camping',
    image: '/images/products/alat-panggang.webp',
    copy: {
      id: {
        name: 'Alat Panggang',
        shortDesc:
          'Alat panggang praktis untuk acara bakar-bakar dan BBQ saat camping atau kumpul keluarga di area Danau Buyan, Beratan, Tamblingan, dan Desa Pancasari.',
        fullDesc:
          'Bikin acara bakar-bakar dan BBQ malam hari makin seru dengan Alat Panggang dari Warung Buk Jero. Mudah dibawa dan praktis digunakan untuk memanggang ikan hasil pancingan, jagung, daging, atau sosis saat berkemah di kawasan Danau Buyan, Beratan, dan Tamblingan. Tersedia lengkap bersama arang dan kebutuhan pendukung lainnya.',
        imageAlt: 'Foto alat panggang BBQ praktis untuk bakar-bakar saat camping di tepi danau',
      },
      en: {
        name: 'Portable BBQ Grill',
        shortDesc:
          'Compact BBQ grill for lakeside cookouts, freshly caught fish, corn, and family camping nights around Lake Buyan.',
        fullDesc:
          'Make evening campouts memorable with a practical portable grill—perfect for grilling fresh fish, sweet corn, meat, or sausages. Available alongside charcoal and fire-starting essentials.',
        imageAlt: 'Photo of a portable BBQ grill in use for camping cookouts',
      },
    },
  },
  {
    id: 'kayu-bakar-arang',
    category: 'camping',
    image: '/images/products/kayu-bakar.webp',
    copy: {
      id: {
        name: 'Kayu Bakar & Arang',
        shortDesc:
          'Kayu bakar kering dan arang siap pakai untuk api unggun, menghangatkan suasana malam, dan kebutuhan memasak saat camping di Danau Buyan, Beratan, Tamblingan, dan Pancasari.',
        fullDesc:
          'Suasana malam di kawasan pegunungan Danau Buyan dan sekitarnya terasa lebih hangat dengan Kayu Bakar kering dan arang dari Warung Buk Jero. Mudah menyala dan cocok untuk membuat api unggun saat camping maupun memasak di alam terbuka.',
        imageAlt: 'Foto tumpukan kayu bakar kering untuk api unggun dan arang camping',
      },
      en: {
        name: 'Dry Firewood & Charcoal',
        shortDesc:
          'Dry firewood and ready-to-light charcoal for campfires, highland warmth, and outdoor grilling in Buyan & Pancasari.',
        fullDesc:
          'Stay warm through chilly mountain nights around Lake Buyan with dry firewood and quality charcoal—easy to light for campfires and outdoor BBQ cooking.',
        imageAlt: 'Photo of a stack of dry split firewood for campfires and outdoor cooking',
      },
    },
  },
  {
    id: 'dupa-perlengkapan-harian',
    category: 'kelontong',
    image: '/images/products/dupa-harian.webp',
    copy: {
      id: {
        name: 'Dupa Sembahyang & Perlengkapan Sehari-hari',
        shortDesc:
          'Dupa sembahyang dan berbagai perlengkapan sehari-hari praktis untuk warga sekitar maupun pengunjung di area Danau Buyan, Beratan, Tamblingan, dan Pancasari.',
        fullDesc:
          'Temukan kebutuhan harian serta perlengkapan sembahyang seperti dupa di Warung Buk Jero untuk mendukung rutinitas rumah tangga maupun kegiatan di kawasan Danau Buyan, Beratan, Tamblingan, dan Desa Pancasari. Praktis dan mudah dijangkau dengan jam buka setiap hari pukul 06:00–22:00 WITA.',
        imageAlt: 'Foto asli rak dupa sembahyang Bali, tisu, deterjen, dan perlengkapan harian di Warung Buk Jero',
      },
      en: {
        name: 'Prayer Incense (Dupa) & Daily Essentials',
        shortDesc:
          'Balinese prayer incense and everyday household necessities for locals and visitors in Pancasari & Lake Buyan.',
        fullDesc:
          'Stock up on Balinese prayer incense (dupa) and everyday essentials in one convenient stop, open daily from 06:00 AM to 10:00 PM WITA.',
        imageAlt: 'Real photo of Balinese prayer incense and daily household essentials at Warung Buk Jero',
      },
    },
  },
  {
    id: 'sembako-snack',
    category: 'kelontong',
    image: '/images/products/sembako-snack.webp',
    copy: {
      id: {
        name: 'Sembako & Snack',
        shortDesc:
          'Berbagai kebutuhan pokok harian (sembako), camilan, dan makanan ringan untuk warga sekitar, pemancing, maupun wisatawan.',
        fullDesc:
          'Lengkapi perbekalan perjalanan, camping, maupun kebutuhan dapur harian dengan pilihan sembako, mie instan, kopi, roti, serta aneka snack yang tersedia lengkap di Warung Buk Jero.',
        imageAlt: 'Foto asli rak sembako, mie instan, kopi, telur, galon air, dan aneka snack di dalam Warung Buk Jero',
      },
      en: {
        name: 'Groceries, Noodles, Coffee & Snacks',
        shortDesc:
          'Daily kitchen staples, instant noodles, coffee, bread, and travel snacks for locals, campers, and anglers.',
        fullDesc:
          'Stock up on basic groceries, instant noodles, hot coffee sachets, bread, and assorted snacks for road trips, lakeside fishing, or campsite breakfasts.',
        imageAlt: 'Real photo of groceries, instant noodles, coffee, and snacks inside Warung Buk Jero',
      },
    },
  },
  {
    id: 'minuman-dingin',
    category: 'minuman',
    image: '/images/products/minuman-dingin.webp',
    copy: {
      id: {
        name: 'Minuman Dingin',
        shortDesc:
          'Pilihan minuman dingin segar untuk melepas dahaga saat memancing, camping, atau berwisata di sekitar Danau Buyan, Beratan, Tamblingan, dan Desa Pancasari.',
        fullDesc:
          'Temani waktu istirahat, perjalanan, atau sesi memancing dan camping Anda dengan pilihan minuman dingin segar dari Warung Buk Jero. Cocok untuk melepas dahaga setelah beraktivitas di sekitar Danau Buyan, Beratan, Tamblingan, maupun Desa Pancasari.',
        imageAlt: 'Foto asli kulkas showcase berisi aneka minuman dingin di Warung Buk Jero',
      },
      en: {
        name: 'Chilled Beverages & Water',
        shortDesc:
          'Refreshing cold drinks and bottled water for anglers, campers, and travelers exploring Bali’s Twin Lakes.',
        fullDesc:
          'Cool down after hiking, fishing, or setting up camp with a variety of chilled bottled drinks and refreshments ready in our cooler.',
        imageAlt: 'Real photo of chilled beverage showcase cooler at Warung Buk Jero',
      },
    },
  },
  {
    id: 'minuman-penghangat-21',
    category: 'minuman',
    image: '/images/products/minuman-21.webp',
    isAdultOnly: true,
    copy: {
      id: {
        name: 'Minuman Penghangat & Produk Tradisional / Kemasan (Khusus 21+)',
        shortDesc:
          'Pilihan minuman penghangat suasana serta minuman kemasan dan tradisional Bali—termasuk varian beralkohol seperti arak, beer, dan produk Orang Tua—untuk area Danau Buyan, Beratan, Tamblingan, dan Pancasari. Khusus 21+ sesuai aturan yang berlaku.',
        fullDesc:
          'Di kawasan pegunungan seperti Danau Buyan, Beratan, Tamblingan, dan Desa Pancasari, udara sejuk hingga dingin sering membuat pengunjung mencari minuman yang terasa hangat saat bersantai. Warung Buk Jero menyediakan pilihan minuman hangat serta produk minuman kemasan dan tradisional Bali—termasuk varian beralkohol seperti arak lokal, beer, dan produk dari merek Orang Tua—untuk kebutuhan dewasa. Layanan dan informasi produk ditujukan khusus bagi pembeli berusia 21 tahun ke atas sesuai ketentuan hukum yang berlaku, serta tidak dianjurkan untuk dikonsumsi secara berlebihan atau saat berkendara.',
        imageAlt: 'Foto asli rak minuman kemasan dan produk Anggur Orang Tua (khusus 21+) di Warung Buk Jero',
      },
      en: {
        name: 'Warming Drinks & Traditional Balinese Spirits (21+ Only)',
        shortDesc:
          'Warming beverages plus bottled and traditional Balinese alcoholic drinks—including local arak, beer, and Orang Tua products. Strictly 21+ under applicable regulations.',
        fullDesc:
          'In the cool mountain air of Lake Buyan, Beratan, Tamblingan, and Pancasari, Warung Buk Jero offers warming drinks alongside traditional Balinese spirits and bottled beverages—including local arak, beer, and Orang Tua brand products—for adult visitors. Available strictly to customers aged 21 years and older in compliance with Indonesian regulations. Please enjoy responsibly and never drink and drive.',
        imageAlt: 'Real photo of bottled beverages and Orang Tua wine products (21+ only) at Warung Buk Jero',
      },
    },
  },
];
