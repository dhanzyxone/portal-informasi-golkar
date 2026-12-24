import { ActivityCard } from '@/components/activity-card'
import { SectionHeading } from '@/components/section-heading'
import type { Kegiatan } from '@/lib/content'

export function LatestActivities({ items }: { items: Kegiatan[] }) {
  if (items.length === 0) return null

  const [lead, ...rest] = items

  return (
    <section className="border-y border-border bg-card py-12 md:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          kicker="Kegiatan"
          title="Kegiatan Golkar"
          subtitle="Agenda dan aktivitas organisasi bersama masyarakat."
          action={{ label: 'Semua Kegiatan', href: '/kegiatan' }}
        />
        <div className="mt-8 grid gap-5 lg:grid-cols-[1.05fr_1fr] lg:items-start">
          <ActivityCard item={lead} variant="card" />
          <div className="flex flex-col gap-4">
            {rest.slice(0, 4).map((item) => (
              <ActivityCard key={item.slug} item={item} variant="row" />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
