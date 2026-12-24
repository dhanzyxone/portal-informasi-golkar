import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, CalendarDays, Clock, MapPin } from 'lucide-react'
import { Content } from 'v0-cms/react'
import { ActivityCard } from '@/components/activity-card'
import { SampleNotice } from '@/components/sample-notice'
import { getKegiatan, getKegiatanList } from '@/lib/content'
import { formatTanggal } from '@/lib/format'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const items = await getKegiatanList()
  return items.map((item) => ({ slug: item.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const item = await getKegiatan(slug)
  if (!item) return { title: 'Kegiatan tidak ditemukan' }
  return { title: item.title, description: item.description }
}

export default async function KegiatanDetailPage({ params }: Props) {
  const { slug } = await params
  const item = await getKegiatan(slug)
  if (!item) notFound()

  const all = await getKegiatanList()
  const sameCategory = all.filter((entry) => entry.slug !== item.slug && entry.kategori === item.kategori)
  const related = (sameCategory.length > 0 ? sameCategory : all.filter((entry) => entry.slug !== item.slug)).slice(0, 3)

  const info = [
    { label: 'Tanggal', value: formatTanggal(item.date), icon: CalendarDays },
    { label: 'Lokasi', value: item.lokasi, icon: MapPin },
    ...(item.waktu ? [{ label: 'Waktu', value: item.waktu, icon: Clock }] : []),
  ]

  return (
    <article className="pb-14 md:pb-20">
      <div className="mx-auto max-w-4xl px-4 pt-6 md:px-6 md:pt-10">
        <Link
          href="/kegiatan"
          className="inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Kembali ke Kegiatan
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          <span className="rounded-full bg-primary px-2.5 py-1 text-[11px] font-bold uppercase leading-none tracking-[0.04em] text-primary-foreground">
            {item.kategori}
          </span>
          <span className="text-xs font-medium text-muted-foreground">Kegiatan</span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-balance sm:text-4xl md:text-[2.75rem]">
          {item.title}
        </h1>
        {item.description && (
          <p className="mt-4 text-lg leading-relaxed text-pretty text-muted-foreground">{item.description}</p>
        )}

        <dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {info.map((row) => {
            const Icon = row.icon
            return (
              <div key={row.label} className="flex items-start gap-3 rounded-2xl border border-border bg-card px-4 py-3.5">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
                  <Icon className="size-[18px]" strokeWidth={2.2} aria-hidden />
                </span>
                <div className="min-w-0">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    {row.label}
                  </dt>
                  <dd className="mt-0.5 font-display text-[15px] font-bold leading-snug text-foreground">{row.value}</dd>
                </div>
              </div>
            )
          })}
        </dl>
      </div>

      <figure className="mx-auto mt-8 max-w-5xl px-4 md:px-6">
        <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-secondary">
          <Image
            src={item.image}
            alt={`Ilustrasi kegiatan: ${item.title}`}
            fill
            priority
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-cover"
          />
        </div>
        <figcaption className="mt-2 text-xs text-muted-foreground">
          Foto ilustrasi — bukan dokumentasi resmi kegiatan.
        </figcaption>
      </figure>

      <div className="mx-auto mt-8 max-w-3xl px-4 md:px-6">
        <Content markdown={item.body} className="editorial" />
        <SampleNotice className="mt-8">
          Catatan kegiatan ini adalah konten contoh. Perbarui dengan dokumentasi resmi sebelum dipublikasikan.
        </SampleNotice>
      </div>

      {related.length > 0 && (
        <section className="mx-auto mt-14 max-w-6xl px-4 md:px-6" aria-labelledby="kegiatan-terkait">
          <div className="flex items-end justify-between gap-4">
            <h2 id="kegiatan-terkait" className="font-display text-2xl font-extrabold tracking-tight">
              Kegiatan Lainnya
            </h2>
            <Link
              href="/kegiatan"
              className="shrink-0 text-sm font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4 hover:decoration-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Semua Kegiatan
            </Link>
          </div>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((entry) => (
              <li key={entry.slug}>
                <ActivityCard item={entry} className="h-full" />
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  )
}
