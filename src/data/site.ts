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
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3948.6007951258935!2d115.14447471220156!3d-8.242835182750568!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd18f22a6e45201%3A0xa186104414063849!2sWarung%20Buk%20Jero%2C%20Danau%20Buyan!5e0!3m2!1sen!2sid!4v1795918623294!5m2!1sen!2sid',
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
