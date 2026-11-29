import type { Lang } from './site';

export interface TranslationContent {
  seo: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    catalog: string;
    about: string;
    location: string;
    notes: string;
    whatsappCta: string;
    menuLabel: string;
    switchLangLabel: string;
  };
  hero: {
    badgeHours: string;
    walkInNote: string;
    headline: string;
    subheadline: string;
    ctaCatalog: string;
    ctaMaps: string;
    imageAlt: string;
    imageCaption: string;
  };
  pillars: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      categoryId: 'mancing' | 'camping' | 'kelontong' | 'minuman';
      title: string;
      description: string;
      badge?: string;
    }>;
  };
  catalog: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabs: Array<{
      id: 'all' | 'mancing' | 'camping' | 'kelontong' | 'minuman';
      label: string;
    }>;
    readMore: string;
    readLess: string;
    askStock: string;
    featuredBadge: string;
    adultBadge: string;
    adultDisclaimerTitle: string;
    adultDisclaimerText: string;
    showingCount: string;
  };
  about: {
    eyebrow: string;
    title: string;
    description: string;
    walkInTitle: string;
    walkInText: string;
    areasLabel: string;
    highlights: Array<{
      label: string;
      value: string;
    }>;
  };
  location: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addressLabel: string;
    hoursLabel: string;
    phoneLabel: string;
    visitLabel: string;
    visitText: string;
    openNow: string;
    closedNow: string;
    openMapsCta: string;
    chatWaCta: string;
    mapTitle: string;
  };
  catatan: {
    eyebrow: string;
    title: string;
    subtitle: string;
    categoryLabel: string;
    readMore: string;
    backToList: string;
    productLinksLabel: string;
    relatedProductsTitle: string;
    emptyTitle: string;
    emptyText: string;
    articleCount: string;
    publishedLabel: string;
  };
  footer: {
    summary: string;
    categoriesTitle: string;
    contactTitle: string;
    complianceTitle: string;
    complianceText: string;
    copyright: string;
    stickyWa: string;
    stickyMaps: string;
  };
}

export const I18N: Record<Lang, TranslationContent> = {
  id: {
    seo: {
      title:
        'Warung Buk Jero, Danau Buyan | Pusat Mancing, Camping & Kelontong Pancasari',
      description:
        'Warung Buk Jero, Danau Buyan adalah toko kelontong lengkap di Desa Pancasari yang melayani Danau Buyan, Beratan, dan Tamblingan. Sedia umpan mancing timus, alat pancing, gas portable camping, sembako, serta minuman (21+). Buka setiap hari 06:00–22:00 WITA.',
    },
    nav: {
      home: 'Beranda',
      catalog: 'Katalog Produk',
      about: 'Tentang Warung',
      location: 'Lokasi & Jam Buka',
      notes: 'Catatan',
      whatsappCta: 'Chat WhatsApp',
      menuLabel: 'Buka menu navigasi',
      switchLangLabel: 'Ganti bahasa ke English',
    },
    hero: {
      badgeHours: 'Buka Setiap Hari · 06:00 – 22:00 WITA',
      walkInNote: 'Langsung datang (Walk-in)',
      headline:
        'Pusat Kebutuhan Mancing, Camping & Kelontong Lengkap di Danau Buyan',
      subheadline:
        'Melayani warga, wisatawan, dan pemancing di kawasan Danau Buyan, Danau Beratan, Danau Tamblingan, dan Desa Pancasari.',
      ctaCatalog: 'Lihat Katalog Produk',
      ctaMaps: 'Buka Rute Google Maps',
      imageAlt:
        'Ilustrasi suasana Warung Buk Jero di tepi Danau Buyan, Desa Pancasari, Bali',
      imageCaption: 'Jalan Wisata Alam Danau Buyan · Desa Pancasari',
    },
    pillars: {
      eyebrow: 'Layanan Unggulan',
      title: 'Semua Kebutuhan Danau & Pegunungan dalam Satu Warung',
      subtitle:
        'Pilih kategori di bawah ini untuk langsung melihat stok produk yang siap dibawa ke lokasi.',
      items: [
        {
          categoryId: 'mancing',
          title: 'Umpan & Alat Pancing Lengkap',
          description:
            'Mulai dari timus hangat khas Warung Buk Jero, pelet ikan, joran, kail, baton, hingga bubu dan tempat ikan.',
        },
        {
          categoryId: 'camping',
          title: 'Perlengkapan Camping & Bakar-bakar',
          description:
            'Gas portable, alat panggang BBQ, serta kayu bakar kering dan arang siap pakai untuk udara dingin pegunungan.',
        },
        {
          categoryId: 'kelontong',
          title: 'Sembako, Dupa & Kebutuhan Harian',
          description:
            'Dupa sembahyang, kebutuhan pokok rumah tangga, mie instan, kopi, roti, dan aneka snack perjalanan.',
        },
        {
          categoryId: 'minuman',
          title: 'Minuman Dingin, Penghangat & Tradisional',
          description:
            'Minuman dingin pelepas dahaga hingga minuman penghangat dan produk tradisional Bali khusus dewasa.',
          badge: '21+',
        },
      ],
    },
    catalog: {
      eyebrow: 'Katalog Produk',
      title: 'Pilih Kebutuhan Anda & Tanya Stok Langsung',
      subtitle:
        'Klik tombol WhatsApp pada produk mana saja untuk menanyakan ketersediaan stok secara cepat ke 0851-5610-5709.',
      tabs: [
        { id: 'all', label: 'Semua' },
        { id: 'mancing', label: 'Mancing' },
        { id: 'camping', label: 'Camping' },
        { id: 'kelontong', label: 'Kelontong & Harian' },
        { id: 'minuman', label: 'Minuman' },
      ],
      readMore: 'Lihat deskripsi lengkap',
      readLess: 'Tutup detail',
      askStock: 'Tanya Stok via WhatsApp',
      featuredBadge: 'Andalan',
      adultBadge: 'Khusus 21+',
      adultDisclaimerTitle: 'Pemberitahuan Kepatuhan Usia 21+',
      adultDisclaimerText:
        'Produk minuman beralkohol (arak lokal Bali, beer, dan produk Orang Tua) hanya dilayani untuk pembeli berusia 21 tahun ke atas sesuai ketentuan hukum yang berlaku. Konsumsi secara bertanggung jawab dan tidak untuk dikonsumsi saat berkendara.',
      showingCount: 'Menampilkan {count} produk',
    },
    about: {
      eyebrow: 'Tentang Warung Buk Jero',
      title: 'Warung Lokal Ramah di Jantung Wisata Tiga Danau Bali',
      description:
        'Warung Buk Jero, Danau Buyan adalah toko kelontong lengkap di Desa Pancasari yang melayani warga sekitar maupun wisatawan dan pemancing di kawasan Danau Buyan, Beratan, Tamblingan, dan Desa Pancasari. Kami menyediakan berbagai kebutuhan sehari-hari, sembako, dan snack, serta umpan mancing timus, pelet ikan, alat pancing, dan perlengkapan camping. Tersedia juga minuman spesial tradisional Bali (arak), beer, serta produk Anggur Orang Tua.',
      walkInTitle: 'Datang Langsung Tanpa Janji Temu',
      walkInText:
        'Cukup mampir langsung ke lokasi kami di Jalan Wisata Alam Danau Buyan, atau hubungi WhatsApp terlebih dahulu untuk memastikan stok sebelum menuju spot mancing atau area camping.',
      areasLabel: 'Area Layanan & Pengunjung:',
      highlights: [
        { label: 'Jam Operasional', value: '06:00 – 22:00 WITA' },
        { label: 'Hari Buka', value: 'Senin – Minggu' },
        { label: 'Kunjungan', value: 'Walk-in Langsung' },
      ],
    },
    location: {
      eyebrow: 'Lokasi & Jam Buka',
      title: 'Mudah Dijangkau dari Jalan Wisata Alam Danau Buyan',
      subtitle:
        'Strategis bagi pemancing pagi hari maupun rombongan camping yang membutuhkan perlengkapan mendadak hingga malam.',
      addressLabel: 'Alamat Lengkap',
      hoursLabel: 'Jam Operasional',
      phoneLabel: 'Telepon / WhatsApp',
      visitLabel: 'Catatan Kunjungan',
      visitText: 'Tidak memerlukan janji temu (walk-in langsung di lokasi).',
      openNow: 'Buka Sekarang (WITA)',
      closedNow: 'Sedang Tutup · Buka 06:00 WITA',
      openMapsCta: 'Buka Rute Google Maps',
      chatWaCta: 'Chat WhatsApp (0851-5610-5709)',
      mapTitle: 'Peta lokasi Warung Buk Jero di Jalan Wisata Alam Danau Buyan, Pancasari',
    },
    catatan: {
      eyebrow: 'Catatan Buk Jero',
      title: 'Catatan & Cerita Seputar Produk Warung Buk Jero',
      subtitle:
        'Informasi, tips, dan cerita singkat seputar produk yang tersedia di warung kami — dari umpan timus khas Pancasari hingga kebutuhan camping di tepi Danau Buyan.',
      categoryLabel: 'Catatan Buk Jero',
      readMore: 'Baca selengkapnya',
      backToList: 'Kembali ke semua catatan',
      productLinksLabel: 'Produk terkait',
      relatedProductsTitle: 'Produk Tersedia di Warung',
      emptyTitle: 'Belum ada catatan',
      emptyText:
        'Catatan dan cerita terbaru akan segera hadir. Silakan kembali lagi nanti.',
      articleCount: '{count} catatan',
      publishedLabel: 'Diterbitkan',
    },
    footer: {
      summary:
        'Toko kelontong, perlengkapan pancing, kebutuhan camping, serta minuman di Jalan Wisata Alam Danau Buyan, Desa Pancasari, Buleleng, Bali.',
      categoriesTitle: 'Kategori Produk',
      contactTitle: 'Kontak & Jam Buka',
      complianceTitle: 'Kepatuhan Usia 21+',
      complianceText:
        'Penjualan dan informasi produk minuman beralkohol (arak, beer, Orang Tua) ditujukan khusus untuk pelanggan berusia 21 tahun ke atas sesuai peraturan yang berlaku. Dilarang berkendara setelah mengonsumsi minuman beralkohol.',
      copyright: '© {year} Warung Buk Jero, Danau Buyan. Desa Pancasari, Bali.',
      stickyWa: 'WhatsApp',
      stickyMaps: 'Rute Maps',
    },
  },
  en: {
    seo: {
      title:
        'Warung Buk Jero, Lake Buyan | Fishing Gear, Camping & Local Store in Pancasari',
      description:
        'Warung Buk Jero, Danau Buyan is a complete local convenience store in Pancasari serving Lake Buyan, Lake Beratan, and Lake Tamblingan. Fishing bait (timus), rods, portable gas, groceries & 21+ beverages. Open daily 06:00–22:00 WITA.',
    },
    nav: {
      home: 'Home',
      catalog: 'Catalog',
      about: 'About Us',
      location: 'Location & Hours',
      notes: 'Notes',
      whatsappCta: 'WhatsApp Us',
      menuLabel: 'Open navigation menu',
      switchLangLabel: 'Switch language to Bahasa Indonesia',
    },
    hero: {
      badgeHours: 'Open Daily · 06:00 AM – 10:00 PM WITA',
      walkInNote: 'Walk-in directly',
      headline:
        'Your One-Stop Fishing, Camping & Local Grocery Store at Lake Buyan',
      subheadline:
        'Serving locals, campers, travelers, and anglers around Lake Buyan, Lake Beratan, Lake Tamblingan, and Pancasari Village.',
      ctaCatalog: 'Browse Product Catalog',
      ctaMaps: 'Open Google Maps Route',
      imageAlt:
        'Illustration of Warung Buk Jero near Lake Buyan, Pancasari Village, North Bali',
      imageCaption: 'Jalan Wisata Alam Danau Buyan · Pancasari Village',
    },
    pillars: {
      eyebrow: 'Featured Services',
      title: 'Everything You Need for the Lakes & Highlands',
      subtitle:
        'Select any category below to jump straight to our ready-to-go stock.',
      items: [
        {
          categoryId: 'mancing',
          title: 'Complete Fishing Bait & Tackle',
          description:
            'Signature warm timus bait, fish pellets, rods, hooks, sinkers, and fish traps or baskets.',
        },
        {
          categoryId: 'camping',
          title: 'Camping & BBQ Essentials',
          description:
            'Portable gas canisters, BBQ grills, plus dry firewood and charcoal for cool highland nights.',
        },
        {
          categoryId: 'kelontong',
          title: 'Groceries, Incense & Daily Needs',
          description:
            'Balinese prayer incense (dupa), daily household staples, instant noodles, coffee, bread, and travel snacks.',
        },
        {
          categoryId: 'minuman',
          title: 'Cold Drinks, Warmers & Balinese Spirits',
          description:
            'Chilled refreshments alongside warming drinks and traditional Balinese alcoholic beverages for adults.',
          badge: '21+',
        },
      ],
    },
    catalog: {
      eyebrow: 'Product Catalog',
      title: 'Explore Products & Check Stock via WhatsApp',
      subtitle:
        'Tap the WhatsApp button on any product card to check real-time availability at 0851-5610-5709.',
      tabs: [
        { id: 'all', label: 'All' },
        { id: 'mancing', label: 'Fishing' },
        { id: 'camping', label: 'Camping' },
        { id: 'kelontong', label: 'Groceries & Daily' },
        { id: 'minuman', label: 'Beverages' },
      ],
      readMore: 'Read full details',
      readLess: 'Hide details',
      askStock: 'Ask Stock via WhatsApp',
      featuredBadge: 'Local Favorite',
      adultBadge: '21+ Only',
      adultDisclaimerTitle: '21+ Age Compliance Notice',
      adultDisclaimerText:
        'Alcoholic beverages (local Balinese arak, beer, and Orang Tua products) are strictly available only to customers aged 21 and above in accordance with applicable regulations. Please enjoy responsibly and never drink and drive.',
      showingCount: 'Showing {count} items',
    },
    about: {
      eyebrow: 'About Our Warung',
      title: 'Warm Local Hospitality in Bali’s Twin Lakes Highlands',
      description:
        'Warung Buk Jero, Danau Buyan is a full-service local grocery and outdoor supply store in Pancasari Village serving residents, travelers, and anglers across Lake Buyan, Lake Beratan, Lake Tamblingan, and Pancasari. We stock daily essentials, groceries, and snacks alongside signature timus fishing bait, fish pellets, fishing tackle, and camping gear—plus traditional Balinese arak, beer, and Orang Tua wine products.',
      walkInTitle: 'Walk-In Anytime — No Appointment Needed',
      walkInText:
        'Drop by directly along Jalan Wisata Alam Danau Buyan, or message us on WhatsApp beforehand to confirm availability before heading to your fishing spot or campsite.',
      areasLabel: 'Areas Served:',
      highlights: [
        { label: 'Opening Hours', value: '06:00 AM – 10:00 PM WITA' },
        { label: 'Open Days', value: 'Monday – Sunday' },
        { label: 'Visit Type', value: 'Walk-in Welcome' },
      ],
    },
    location: {
      eyebrow: 'Location & Opening Hours',
      title: 'Easy Stop Right on Jalan Wisata Alam Danau Buyan',
      subtitle:
        'Convenient for early-morning anglers at sunrise and evening campers needing extra supplies.',
      addressLabel: 'Full Address',
      hoursLabel: 'Opening Hours',
      phoneLabel: 'Phone / WhatsApp',
      visitLabel: 'Visitor Note',
      visitText: 'No appointment required (walk-in directly at the store).',
      openNow: 'Open Now (WITA)',
      closedNow: 'Currently Closed · Opens 06:00 AM WITA',
      openMapsCta: 'Open Google Maps Directions',
      chatWaCta: 'Chat on WhatsApp (0851-5610-5709)',
      mapTitle: 'Map location of Warung Buk Jero on Jalan Wisata Alam Danau Buyan, Pancasari',
    },
    catatan: {
      eyebrow: "Catatan Buk Jero",
      title: "Notes & Stories Behind Warung Buk Jero's Products",
      subtitle:
        'Guides, tips, and short stories about the products we stock — from our signature Pancasari timus bait to camping essentials on the shore of Lake Buyan.',
      categoryLabel: "Catatan Buk Jero",
      readMore: 'Read more',
      backToList: 'Back to all notes',
      productLinksLabel: 'Related products',
      relatedProductsTitle: 'Available at the Warung',
      emptyTitle: 'No notes yet',
      emptyText: 'Fresh notes and stories are on the way. Please check back soon.',
      articleCount: '{count} notes',
      publishedLabel: 'Published',
    },
    footer: {
      summary:
        'Local grocery store, fishing tackle, camping gear, and beverages at Jalan Wisata Alam Danau Buyan, Pancasari, Buleleng, Bali.',
      categoriesTitle: 'Product Categories',
      contactTitle: 'Contact & Hours',
      complianceTitle: '21+ Age Compliance',
      complianceText:
        'Alcoholic beverage products (arak, beer, Orang Tua) are strictly intended for customers aged 21+ under applicable Indonesian laws. Never drive after consuming alcohol.',
      copyright: '© {year} Warung Buk Jero, Danau Buyan. Pancasari Village, Bali.',
      stickyWa: 'WhatsApp',
      stickyMaps: 'Directions',
    },
  },
};
