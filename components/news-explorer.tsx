'use client'

import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, Search, X } from 'lucide-react'
import { NewsCard } from '@/components/news-card'
import type { Berita } from '@/lib/content'
import { cn } from '@/lib/utils'

const PER_PAGE = 6

export function NewsExplorer({ items }: { items: Berita[] }) {
  const [query, setQuery] = useState('')
  const [kategori, setKategori] = useState('Semua')
  const [page, setPage] = useState(1)

  const kategoriList = useMemo(
    () => ['Semua', ...Array.from(new Set(items.map((item) => item.kategori)))],
    [items],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return items.filter((item) => {
      const cocokKategori = kategori === 'Semua' || item.kategori === kategori
      const cocokQuery =
        !q || [item.title, item.description, item.kategori].some((text) => text.toLowerCase().includes(q))
      return cocokKategori && cocokQuery
    })
  }, [items, query, kategori])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const currentPage = Math.min(page, totalPages)
  const visible = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE)

  const resetPage = () => setPage(1)

  return (
    <div>
      <div className="flex flex-col gap-4">
        <div className="relative max-w-xl">
          <label htmlFor="cari-berita" className="sr-only">
            Cari berita
          </label>
          <Search
            className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <input
            id="cari-berita"
            type="search"
            inputMode="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              resetPage()
            }}
            placeholder="Cari judul atau kata kunci berita..."
            className="h-12 w-full rounded-xl border border-border bg-card pl-11 pr-11 text-[15px] text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('')
                resetPage()
              }}
              aria-label="Hapus pencarian"
              className="absolute right-2.5 top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="size-4" aria-hidden />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori berita">
          {kategoriList.map((item) => {
            const active = kategori === item
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setKategori(item)
                  resetPage()
                }}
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
      </div>

      <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
        Menampilkan {visible.length} dari {filtered.length} berita
        {kategori !== 'Semua' && <> dalam kategori {kategori}</>}
      </p>

      {visible.length > 0 ? (
        <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <li key={item.slug}>
              <NewsCard item={item} className="h-full" />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-5 rounded-2xl border border-dashed border-border bg-card px-6 py-12 text-center">
          <p className="font-display text-lg font-bold text-foreground">Berita tidak ditemukan</p>
          <p className="mx-auto mt-1.5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Coba gunakan kata kunci lain atau pilih kategori yang berbeda.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('')
              setKategori('Semua')
              resetPage()
            }}
            className="mt-5 inline-flex h-10 items-center rounded-xl bg-primary px-4 text-sm font-bold text-primary-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Reset filter
          </button>
        </div>
      )}

      {totalPages > 1 && (
        <nav aria-label="Paginasi berita" className="mt-10 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-border bg-card px-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40"
          >
            <ChevronLeft className="size-4" aria-hidden />
            Sebelumnya
          </button>

          <p className="text-sm font-medium text-muted-foreground sm:hidden">
            Halaman {currentPage} dari {totalPages}
          </p>

          <ul className="hidden items-center gap-1.5 sm:flex">
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
              <li key={number}>
                <button
                  type="button"
                  onClick={() => setPage(number)}
                  aria-current={number === currentPage ? 'page' : undefined}
                  aria-label={`Halaman ${number}`}
                  className={cn(
                    'inline-flex size-10 items-center justify-center rounded-xl border text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    number === currentPage
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-card text-charcoal hover:bg-secondary',
                  )}
                >
                  {number}
                </button>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-border bg-card px-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40"
          >
            Berikutnya
            <ChevronRight className="size-4" aria-hidden />
          </button>
        </nav>
      )}
    </div>
  )
}
