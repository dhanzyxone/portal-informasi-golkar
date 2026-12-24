import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Berita } from '@/lib/content'
import { formatTanggalPendek } from '@/lib/format'
import { cn } from '@/lib/utils'

export function CategoryBadge({ label, className }: { label: string; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full bg-primary px-2.5 py-1 text-[11px] font-bold uppercase leading-none tracking-[0.04em] text-primary-foreground',
        className,
      )}
    >
      {label}
    </span>
  )
}

type NewsCardProps = {
  item: Berita
  variant?: 'featured' | 'default'
  priority?: boolean
  className?: string
}

export function NewsCard({ item, variant = 'default', priority = false, className }: NewsCardProps) {
  if (variant === 'featured') {
    return (
      <article
        className={cn(
          'group relative overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md focus-within:ring-2 focus-within:ring-ring',
          className,
        )}
      >
        <div className="grid lg:grid-cols-[1.15fr_1fr]">
          <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[400px]">
            <Image
              src={item.image}
              alt=""
              fill
              priority={priority}
              sizes="(min-width: 1024px) 640px, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
          <div className="flex flex-col p-6 md:p-8 lg:p-10">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <CategoryBadge label={item.kategori} />
              <time dateTime={item.date} className="text-xs font-medium text-muted-foreground">
                {formatTanggalPendek(item.date)}
              </time>
              <span aria-hidden className="text-muted-foreground/50">
                ·
              </span>
              <span className="text-xs font-medium text-muted-foreground">{item.menitBaca} menit baca</span>
            </div>
            <h3 className="mt-4 font-display text-2xl font-extrabold leading-[1.15] tracking-tight text-balance sm:text-3xl">
              <Link href={`/berita/${item.slug}`} className="outline-none after:absolute after:inset-0">
                {item.title}
              </Link>
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-pretty text-muted-foreground">{item.description}</p>
            <span className="mt-6 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-foreground lg:mt-auto lg:pt-8">
              Baca selengkapnya
              <ArrowUpRight className="size-4" aria-hidden />
            </span>
          </div>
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
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col px-2 pt-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <CategoryBadge label={item.kategori} />
          <time dateTime={item.date} className="text-xs font-medium text-muted-foreground">
            {formatTanggalPendek(item.date)}
          </time>
        </div>
        <h3 className="mt-3 font-display text-lg font-bold leading-snug tracking-tight text-pretty">
          <Link href={`/berita/${item.slug}`} className="outline-none after:absolute after:inset-0">
            {item.title}
          </Link>
        </h3>
        {item.description && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
        )}
        <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-foreground">
          Baca selengkapnya
          <ArrowUpRight className="size-4" aria-hidden />
        </span>
      </div>
    </article>
  )
}
