'use client'

import { useMemo, useState } from 'react'
import { ActivityCard } from '@/components/activity-card'
import type { Kegiatan } from '@/lib/content'
import { cn } from '@/lib/utils'

export function ActivityExplorer({ items }: { items: Kegiatan[] }) {
  const [kategori, setKategori] = useState('Semua')

  const kategoriList = useMemo(
    () => ['Semua', ...Array.from(new Set(items.map((item) => item.kategori)))],
    [items],
  )

  const filtered = kategori === 'Semua' ? items : items.filter((item) => item.kategori === kategori)

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori kegiatan">
        {kategoriList.map((item) => {
          const active = kategori === item
          return (
            <button
              key={item}
              type="button"
              aria-pressed={active}
              onClick={() => setKategori(item)}
              className={cn(
                'rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                active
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
        Menampilkan {filtered.length} dari {items.length} kegiatan
        {kategori !== 'Semua' && <> dalam kategori {kategori}</>}
      </p>

      {filtered.length > 0 ? (
        <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <li key={item.slug}>
              <ActivityCard item={item} className="h-full" />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-5 rounded-2xl border border-dashed border-border bg-card px-6 py-12 text-center">
          <p className="font-display text-lg font-bold text-foreground">Belum ada kegiatan</p>
          <p className="mx-auto mt-1.5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Belum ada kegiatan pada kategori ini. Silakan pilih kategori lain.
          </p>
        </div>
      )}
    </div>
  )
}
