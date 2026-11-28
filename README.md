# Website Warung Buk Jero, Danau Buyan

Website resmi **Warung Buk Jero, Danau Buyan** (Desa Pancasari, Kecamatan Sukasada, Kabupaten Buleleng, Bali) dibangun dengan **Astro**, **Tailwind CSS**, dan dikonfigurasi untuk **Cloudflare Workers Static Assets**.

## Menjalankan di Local

```bash
# Development server (Astro)
npm run dev

# Build static & typecheck
npm run build

# Preview via Cloudflare Workers runtime lokal (Wrangler)
npm run preview
```

## Mengganti Foto Placeholder dengan Foto Asli

Saat ini website memakai ilustrasi SVG placeholder agar ringan dan siap uji coba. Untuk mengganti dengan foto asli warung dan produk:

1. Simpan foto asli (disarankan format `.webp` atau `.jpg`, rasio `10:7` untuk hero dan `4:3` untuk kartu produk) ke folder `public/images/`.
2. Update path gambar di:
   - `src/data/site.ts` (`heroImage`)
   - `src/data/catalog.ts` (properti `image` pada masing-masing dari 12 produk)
3. Jika sudah punya link Share / Place ID Google Maps yang persis, perbarui `googleMapsUrl` dan `googleMapsEmbedUrl` di `src/data/site.ts`.

## Deploy ke Cloudflare Workers

```bash
npx wrangler login
npm run deploy
```

Setelah live, perbarui `site` di `astro.config.mjs` dan `public/robots.txt` jika menggunakan domain custom, lalu daftarkan URL website ke **Google Business Profile → Edit Profil → Kontak → Situs Web**.
