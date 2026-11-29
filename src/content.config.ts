import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Artikel "Catatan Buk Jero".
 * Struktur folder `id/` dan `en/` menentukan bahasa + slug:
 *   id/timus-umpan.md  -> id "id/timus-umpan"  -> /catatan/timus-umpan/
 *   en/timus-umpan.md  -> id "en/timus-umpan"  -> /en/catatan/timus-umpan/
 */
const catatan = defineCollection({
  loader: glob({ base: './src/content/catatan', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.string().default('Catatan Buk Jero'),
    /** id produk dari catalog.ts — dipakai untuk internal link ke katalog */
    products: z.array(z.string()).default([]),
    cover: z.string().optional(),
    featured: z.boolean().default(false),
  }),
});

export const collections = { catatan };
