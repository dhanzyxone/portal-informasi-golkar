import { z } from 'zod'
import { defaultSchema, defineCollection, defineConfig } from 'v0-cms/config'

export const kategoriBerita = [
  'Nasional',
  'Daerah',
  'Organisasi',
  'Program',
  'Pengumuman',
] as const

export const kategoriKegiatan = [
  'Rapat',
  'Sosial',
  'Pendidikan',
  'Olahraga',
  'Budaya',
  'Pemuda',
] as const

export const kategoriGaleri = [
  'Kegiatan',
  'Sosial',
  'Budaya',
  'Olahraga',
  'Pemuda',
] as const

export default defineConfig({
  collections: {
    berita: defineCollection({
      label: 'Berita',
      schema: defaultSchema.extend({
        kategori: z.enum(kategoriBerita),
        penulis: z.string().optional(),
        menitBaca: z.number().int().optional(),
        unggulan: z.boolean().default(false),
      }),
    }),
    kegiatan: defineCollection({
      label: 'Kegiatan',
      schema: defaultSchema.extend({
        kategori: z.enum(kategoriKegiatan),
        lokasi: z.string(),
        waktu: z.string().optional(),
      }),
    }),
    program: defineCollection({
      label: 'Program',
      schema: defaultSchema.extend({
        bidang: z.string(),
        ikon: z.enum(['pendidikan', 'ekonomi', 'kesehatan', 'digital']).default('pendidikan'),
        poin: z.array(z.string()).default([]),
      }),
    }),
    galeri: defineCollection({
      label: 'Galeri',
      schema: defaultSchema.extend({
        kategori: z.enum(kategoriGaleri),
      }),
    }),
  },
})
