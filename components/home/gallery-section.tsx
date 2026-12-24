import Image from 'next/image'
import Link from 'next/link'
import { SectionHeading } from '@/components/section-heading'
import type { GaleriItem } from '@/lib/content'

export function GallerySection({ items }: { items: GaleriItem[] }) {
  if (items.length === 0) return null

  return (
    <section className="py-12 md:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          kicker="Galeri"
          title="Dokumentasi Kegiatan"
          subtitle="Kumpulan foto kegiatan, aktivitas organisasi, dan keterlibatan masyarakat."
          action={{ label: 'Lihat Semua Galeri', href: '/galeri' }}
        />

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
          {items.slice(0, 6).map((item) => (
            <li key={item.slug}>
              <Link
                href="/galeri"
                className="group relative block overflow-hidden rounded-2xl bg-secondary outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <span className="relative block aspect-[4/3]">
                  <Image
                    src={item.image}
                    alt={`${item.title} — foto ilustrasi kegiatan`}
                    fill
                    sizes="(min-width: 768px) 360px, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                </span>
                <span
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent"
                />
                <span className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                    {item.kategori}
                  </span>
                  <span className="mt-1 block font-display text-sm font-bold leading-tight text-ink-foreground sm:text-base">
                    {item.title}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
