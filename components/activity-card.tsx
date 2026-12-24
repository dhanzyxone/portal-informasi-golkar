import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, MapPin } from 'lucide-react'
import type { Kegiatan } from '@/lib/content'
import { formatTanggalPendek, tanggalParts } from '@/lib/format'
import { cn } from '@/lib/utils'

export function DateBadge({ date, className }: { date: string; className?: string }) {
  const { hari, bulan } = tanggalParts(date)
  if (!hari) return null
  return (
    <span
      className={cn(
        'flex w-12 flex-col items-center rounded-xl bg-primary px-1 py-1.5 leading-none text-primary-foreground shadow-sm',
        className,
      )}
    >
      <span className="font-display text-lg font-extrabold">{hari}</span>
      <span className="text-[10px] font-bold uppercase tracking-[0.08em]">{bulan}</span>
    </span>
  )
}

type ActivityCardProps = {
  item: Kegiatan
  variant?: 'card' | 'row'
  className?: string
}

export function ActivityCard({ item, variant = 'card', className }: ActivityCardProps) {
  if (variant === 'row') {
    return (
      <article
        className={cn(
          'group relative flex gap-4 rounded-2xl border border-border bg-card p-3 shadow-sm transition-shadow hover:shadow-md focus-within:ring-2 focus-within:ring-ring',
          className,
        )}
      >
        <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-xl bg-secondary sm:h-32 sm:w-44">
          <Image
            src={item.image}
            alt=""
            fill
            sizes="(min-width: 640px) 176px, 112px"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
          />
        </div>
        <div className="flex min-w-0 flex-1 flex-col py-0.5 pr-1">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-muted-foreground">
            <time dateTime={item.date}>{formatTanggalPendek(item.date)}</time>
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3.5" aria-hidden />
              {item.lokasi}
            </span>
          </div>
          <h3 className="mt-1.5 font-display text-base font-bold leading-snug tracking-tight text-pretty sm:text-lg">
            <Link href={`/kegiatan/${item.slug}`} className="outline-none after:absolute after:inset-0">
              {item.title}
            </Link>
          </h3>
          <p className="mt-1.5 hidden line-clamp-2 text-sm leading-relaxed text-muted-foreground sm:block">
            {item.description}
          </p>
          <span className="mt-auto inline-flex items-center gap-1 pt-2 text-xs font-semibold text-foreground">
            Lihat Detail
            <ArrowUpRight className="size-3.5" aria-hidden />
          </span>
        </div>
      </article>
    )
  }

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col rounded-2xl border border-border bg-card p-3 pb-5 shadow-sm transition-shadow hover:shadow-md focus-within:ring-2 focus-within:ring-ring',
        className,
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-secondary">
        <Image
          src={item.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <DateBadge date={item.date} className="absolute left-3 top-3" />
      </div>
      <div className="flex flex-1 flex-col px-2 pt-4">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-muted-foreground">
          <span className="font-semibold uppercase tracking-[0.1em] text-foreground">{item.kategori}</span>
          <span aria-hidden className="text-muted-foreground/50">
            ·
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="size-3.5" aria-hidden />
            {item.lokasi}
          </span>
        </div>
        <h3 className="mt-2.5 font-display text-lg font-bold leading-snug tracking-tight text-pretty">
          <Link href={`/kegiatan/${item.slug}`} className="outline-none after:absolute after:inset-0">
            {item.title}
          </Link>
        </h3>
        {item.description && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
        )}
        <span className="mt-auto inline-flex items-center gap-1.5 self-start pt-4 text-xs font-semibold text-foreground">
          <span className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5">
            Lihat Detail
            <ArrowUpRight className="size-3.5" aria-hidden />
          </span>
        </span>
      </div>
    </article>
  )
}
