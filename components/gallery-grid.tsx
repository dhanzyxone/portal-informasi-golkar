'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import { Dialog } from '@base-ui/react/dialog'
import { X, ZoomIn } from 'lucide-react'
import type { GaleriItem } from '@/lib/content'
import { formatTanggalPendek } from '@/lib/format'
import { cn } from '@/lib/utils'

export function GalleryGrid({ items }: { items: GaleriItem[] }) {
  const [kategori, setKategori] = useState('Semua')
  const [active, setActive] = useState<GaleriItem | null>(null)

  const kategoriList = useMemo(
    () => ['Semua', ...Array.from(new Set(items.map((item) => item.kategori)))],
    [items],
  )

  const filtered = kategori === 'Semua' ? items : items.filter((item) => item.kategori === kategori)

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori galeri">
        {kategoriList.map((item) => {
          const isActive = kategori === item
          return (
            <button
              key={item}
              type="button"
              aria-pressed={isActive}
              onClick={() => setKategori(item)}
              className={cn(
                'rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                isActive
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-charcoal hover:bg-secondary',
              )}
            >
              {item}
            </button>
          )
        })}
      </div>

      <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
        {filtered.length} foto · pilih foto untuk melihat lebih besar
      </p>

      {filtered.length > 0 ? (
        <ul className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((item) => (
            <li key={item.slug}>
              <button
                type="button"
                onClick={() => setActive(item)}
                aria-label={`Perbesar foto: ${item.title}`}
                className="group relative block w-full overflow-hidden rounded-2xl bg-secondary text-left outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <span className="relative block aspect-square">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 280px, (min-width: 768px) 33vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </span>
                <span
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/15 to-transparent"
                />
                <span className="absolute inset-x-0 bottom-0 p-3">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                    {item.kategori}
                  </span>
                  <span className="mt-0.5 block font-display text-sm font-bold leading-tight text-ink-foreground">
                    {item.title}
                  </span>
                </span>
                <span
                  aria-hidden
                  className="absolute right-2.5 top-2.5 grid size-8 place-items-center rounded-full bg-card/90 text-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <ZoomIn className="size-4" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-5 rounded-2xl border border-dashed border-border bg-card px-6 py-12 text-center">
          <p className="font-display text-lg font-bold text-foreground">Belum ada foto</p>
          <p className="mx-auto mt-1.5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Belum ada dokumentasi pada kategori ini.
          </p>
        </div>
      )}

      <Dialog.Root
        open={active !== null}
        onOpenChange={(open) => {
          if (!open) setActive(null)
        }}
      >
        <Dialog.Portal>
          <Dialog.Backdrop className="dialog-backdrop fixed inset-0 z-50 bg-ink/80 backdrop-blur-sm" />
          <Dialog.Popup className="dialog-popup fixed inset-x-3 top-1/2 z-50 mx-auto max-h-[90dvh] w-auto max-w-3xl -translate-y-1/2 overflow-y-auto rounded-3xl bg-card shadow-2xl outline-none sm:inset-x-6">
            {active && (
              <>
                <Dialog.Title className="sr-only">{active.title}</Dialog.Title>
                <Dialog.Description className="sr-only">{active.description}</Dialog.Description>
                <div className="relative aspect-[3/2] w-full bg-secondary">
                  <Image
                    src={active.image}
                    alt={`${active.title} — ${active.description}`}
                    fill
                    sizes="(min-width: 768px) 768px, 100vw"
                    className="object-cover"
                  />
                  <Dialog.Close
                    aria-label="Tutup foto"
                    className="absolute right-3 top-3 inline-flex size-10 items-center justify-center rounded-full bg-card/95 text-foreground shadow-sm transition-colors hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <X className="size-5" aria-hidden />
                  </Dialog.Close>
                </div>
                <div className="p-5 sm:p-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    {active.kategori} · {formatTanggalPendek(active.date)}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold tracking-tight sm:text-xl">{active.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{active.description}</p>
                </div>
              </>
            )}
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  )
}
