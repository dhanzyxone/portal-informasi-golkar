import { NewsCard } from '@/components/news-card'
import { SectionHeading } from '@/components/section-heading'
import type { Berita } from '@/lib/content'

export function FeaturedNews({ items }: { items: Berita[] }) {
  if (items.length === 0) return null

  const featured = items.find((item) => item.unggulan) ?? items[0]
  const others = items.filter((item) => item.slug !== featured.slug).slice(0, 3)

  return (
    <section id="informasi-terbaru" className="scroll-mt-20 py-12 md:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          kicker="Berita"
          title="Informasi Terbaru"
          subtitle="Kabar dan perkembangan terbaru."
          action={{ label: 'Semua Berita', href: '/berita' }}
        />
        <div className="mt-8 space-y-5">
          <NewsCard item={featured} variant="featured" priority />
          {others.length > 0 && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((item) => (
                <NewsCard key={item.slug} item={item} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
