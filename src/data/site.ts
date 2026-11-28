export type Lang = 'id' | 'en';

export const SITE = {
  name: 'Warung Buk Jero, Danau Buyan',
  shortName: 'Warung Buk Jero',
  taglineArea: 'Danau Buyan · Beratan · Tamblingan · Pancasari',
  phoneDisplay: '0851-5610-5709',
  phoneE164: '6285156105709',
  hoursDisplay: {
    id: 'Senin – Minggu, 06:00 – 22:00 WITA',
    en: 'Monday – Sunday, 06:00 AM – 10:00 PM WITA',
  },
  openHourWita: 6,
  closeHourWita: 22,
  address:
    'Jalan Wisata Alam Danau Buyan, Pancasari, Kecamatan Sukasada, Kabupaten Buleleng, Bali 81161',
  serviceAreas: [
    'Danau Buyan',
    'Danau Beratan',
    'Danau Tamblingan',
    'Desa Pancasari',
    'Kec. Sukasada',
    'Kab. Buleleng',
  ],
  googleMapsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Warung+Buk+Jero,+Danau+Buyan&destination_place_id=ChIJAVLkpiKP0S0RSTgGFEQQhqE',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?query_place_id=ChIJAVLkpiKP0S0RSTgGFEQQhqE&q=Warung+Buk+Jero,+Danau+Buyan&z=17&ie=UTF8&iwloc=&output=embed',
  logoFull: '/images/logo.webp',
  logoMark: '/images/logo-mark.webp',
  heroImage: '/images/warung-depan.webp',
  aboutImage: '/images/warung-samping.webp',
  signboardImage: '/images/pelang-warung.webp',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE.phoneE164}?text=${encodeURIComponent(message)}`;
}

export function buildProductWhatsAppUrl(productName: string, lang: Lang): string {
  const message =
    lang === 'id'
      ? `Halo Warung Buk Jero, apakah stok ${productName} tersedia?`
      : `Hello Warung Buk Jero, is ${productName} currently in stock?`;
  return buildWhatsAppUrl(message);
}

export function buildGeneralWhatsAppUrl(lang: Lang): string {
  const message =
    lang === 'id'
      ? 'Halo Warung Buk Jero, saya ingin tanya ketersediaan produk di warung.'
      : 'Hello Warung Buk Jero, I would like to ask about product availability at your store.';
  return buildWhatsAppUrl(message);
}
