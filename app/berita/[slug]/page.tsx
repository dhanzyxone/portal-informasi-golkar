import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, CalendarDays, Clock, User } from 'lucide-react'
import { Content } from 'v0-cms/react'
import { CategoryBadge, NewsCard } from '@/components/news-card'
import { SampleNotice } from '@/components/sample-notice'
import { getBerita, getBeritaList } from '@/lib/content'
import { formatTanggal } from '@/lib/format'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const items = await getBeritaList()
  return items.map((item) => ({ slug: item.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const item = await getBerita(slug)
  if (!item) return { title: 'Berita tidak ditemukan' }
  return { title: item.title, description: item.description }
}

export default async function BeritaDetailPage({ params }: Props) {
  const { slug } = await params
  const item = await getBerita(slug)
  if (!item) notFound()

  const all = await getBeritaList()
  const sameCategory = all.filter((entry) => entry.slug !== item.slug && entry.kategori === item.kategori)
  const related = (sameCategory.length > 0 ? sameCategory : all.filter((entry) => entry.slug !== item.slug)).slice(0, 3)

  return (
    <article className="pb-14 md:pb-20">
      <div className="mx-auto max-w-4xl px-4 pt-6 md:px-6 md:pt-10">
        <Link
          href="/berita"
          className="inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Kembali ke Berita
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2.5">
          <CategoryBadge label={item.kategori} />
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <CalendarDays className="size-3.5" aria-hidden />
            <time dateTime={item.date}>{formatTanggal(item.date)}</time>
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <User className="size-3.5" aria-hidden />
            {item.penulis}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <Clock className="size-3.5" aria-hidden />
            {item.menitBaca} menit baca
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-balance sm:text-4xl md:text-[2.75rem]">
          {item.title}
        </h1>
        {item.description && (
          <p className="mt-4 text-lg leading-relaxed text-pretty text-muted-foreground">{item.description}</p>
        )}
      </div>

      <figure className="mx-auto mt-8 max-w-5xl px-4 md:px-6">
        <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-secondary">
          <Image
            src={item.image}
            alt={`Ilustrasi artikel: ${item.title}`}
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

        {item.tags.length > 0 && (
          <ul className="mt-10 flex flex-wrap gap-2" aria-label="Tag artikel">
            {item.tags.map((tag) => (
              <li key={tag} className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-charcoal">
                #{tag}
              </li>
            ))}
          </ul>
        )}

        <SampleNotice className="mt-8">
          Artikel ini adalah konten contoh. Perbarui atau ganti isinya melalui dashboard konten sebelum
          dipublikasikan sebagai informasi resmi.
        </SampleNotice>
      </div>

      {related.length > 0 && (
        <section className="mx-auto mt-14 max-w-6xl px-4 md:px-6" aria-labelledby="berita-terkait">
          <div className="flex items-end justify-between gap-4">
            <h2 id="berita-terkait" className="font-display text-2xl font-extrabold tracking-tight">
              Berita Terkait
            </h2>
            <Link
              href="/berita"
              className="shrink-0 text-sm font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4 hover:decoration-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Semua Berita
            </Link>
          </div>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((entry) => (
              <li key={entry.slug}>
                <NewsCard item={entry} className="h-full" />
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  )
}
