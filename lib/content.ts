import { createCms } from 'v0-cms'
import cmsConfig from '@/v0-cms.config'

const cms = createCms({ config: cmsConfig })

export type Berita = {
  slug: string
  title: string
  description: string
  date: string
  image: string
  kategori: string
  penulis: string
  menitBaca: number
  unggulan: boolean
  tags: string[]
  body: string
}

export type Kegiatan = {
  slug: string
  title: string
  description: string
  date: string
  image: string
  kategori: string
  lokasi: string
  waktu: string
  body: string
}

export type Program = {
  slug: string
  title: string
  description: string
  date: string
  image: string
  bidang: string
  ikon: 'pendidikan' | 'ekonomi' | 'kesehatan' | 'digital'
  poin: string[]
  body: string
}

export type GaleriItem = {
  slug: string
  title: string
  description: string
  date: string
  image: string
  kategori: string
}

const isPublished = (status: string | undefined) => status === 'published'

export async function        getBeritaList(): Promise<Berita[]> {
  const entries = await cms.getEntries('berita')
  return entries.filter((entry) => isPublished(entry.data.status)).map((entry) => ({
    slug: entry.slug,
    title: entry.data.title,
    description: entry.data.description ?? '',
    date: entry.data.date ?? '',
    image: entry.data.image ?? '/images/hero.jpg',
    kategori: entry.data.kategori,
    penulis: entry.data.penulis ?? 'Redaksi Portal Golkar',
    menitBaca: entry.data.menitBaca ?? 3,
    unggulan: entry.data.unggulan ?? false,
    tags: entry.data.tags ?? [],
    body: entry.body,
  }))
}

export async function getBerita(slug: string): Promise<Berita | null> {
  const entry = await cms.getEntry('berita', slug)
  if (!entry || !isPublished(entry.data.status)) return null
  return {
    slug: entry.slug,
    title: entry.data.title,
    description: entry.data.description ?? '',
    date: entry.data.date ?? '',
    image: entry.data.image ?? '/images/hero.jpg',
    kategori: entry.data.kategori,
    penulis: entry.data.penulis ?? 'Redaksi Portal Golkar',
    menitBaca: entry.data.menitBaca ?? 3,
    unggulan: entry.data.unggulan ?? false,
    tags: entry.data.tags ?? [],
    body: entry.body,
  }
}

export async function getKegiatanList(): Promise<Kegiatan[]> {
  const entries = await cms.getEntries('kegiatan')
  return entries.filter((entry) => isPublished(entry.data.status)).map((entry) => ({
    slug: entry.slug,
    title: entry.data.title,
    description: entry.data.description ?? '',
    date: entry.data.date ?? '',
    image: entry.data.image ?? '/images/hero.jpg',
    kategori: entry.data.kategori,
    lokasi: entry.data.lokasi,
    waktu: entry.data.waktu ?? '',
    body: entry.body,
  }))
}

export async function getKegiatan(slug: string): Promise<Kegiatan | null> {
  const entry = await cms.getEntry('kegiatan', slug)
  if (!entry || !isPublished(entry.data.status)) return null
  return {
    slug: entry.slug,
    title: entry.data.title,
    description: entry.data.description ?? '',
    date: entry.data.date ?? '',
    image: entry.data.image ?? '/images/hero.jpg',
    kategori: entry.data.kategori,
    lokasi: entry.data.lokasi,
    waktu: entry.data.waktu ?? '',
    body: entry.body,
  }
}

export async function getProgramList(): Promise<Program[]> {
  const entries = await cms.getEntries('program')
  return entries.filter((entry) => isPublished(entry.data.status)).map((entry) => ({
    slug: entry.slug,
    title: entry.data.title,
    description: entry.data.description ?? '',
    date: entry.data.date ?? '',
    image: entry.data.image ?? '/images/hero.jpg',
    bidang: entry.data.bidang,
    ikon: entry.data.ikon ?? 'pendidikan',
    poin: entry.data.poin ?? [],
    body: entry.body,
  }))
}

export async function getGaleriList(): Promise<GaleriItem[]> {
  const entries = await cms.getEntries('galeri')
  return entries.filter((entry) => isPublished(entry.data.status)).map((entry) => ({
    slug: entry.slug,
    title: entry.data.title,
    description: entry.data.description ?? '',
    date: entry.data.date ?? '',
    image: entry.data.image ?? '/images/hero.jpg',
    kategori: entry.data.kategori,
  }))
}
