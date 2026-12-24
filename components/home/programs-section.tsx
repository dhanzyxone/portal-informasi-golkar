import Image from 'next/image'
import { GraduationCap, HeartPulse, Laptop, Store } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import type { Program } from '@/lib/content'

export const programIcons = {
  pendidikan: GraduationCap,
  ekonomi: Store,
  kesehatan: HeartPulse,
  digital: Laptop,
} as const

export function ProgramsSection({ items }: { items: Program[] }) {
  if (items.length === 0) return null

  return (
    <section className="border-y border-border bg-card py-12 md:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          kicker="Program"
          title="Program & Inisiatif"
          subtitle="Gambaran bidang program dan kegiatan publik yang disiapkan organisasi."
          action={{ label: 'Lihat Semua Program', href: '/program' }}
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {items.slice(0, 4).map((item) => {
            const Icon = programIcons[item.ikon] ?? GraduationCap
            return (
              <article
                key={item.slug}
                className="flex flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-sm sm:flex-row"
              >
                <div className="relative aspect-[16/10] shrink-0 overflow-hidden bg-secondary sm:aspect-auto sm:w-40 lg:w-44">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 176px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                      <Icon className="size-4 text-foreground" aria-hidden />
                      {item.bidang}
                    </span>
                    <span className="ml-auto rounded-full border border-border px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                      Contoh
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug tracking-tight text-pretty">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
              </article>
            )
          })}
        </div>

        <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
          Konten program masih berupa contoh format. Program, capaian, dan klaim resmi akan ditampilkan setelah
          tersedia dan diverifikasi.
        </p>
      </div>
    </section>
  )
}
