import Link from 'next/link'
import { ArrowRight, ArrowUpRight, BookOpen, Network, Target } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { Button } from '@/components/ui/button'

const cards = [
  {
    title: 'Sejarah',
    description: 'Perjalanan organisasi dari masa ke masa, disusun dalam lini masa yang mudah ditelusuri.',
    href: '/tentang/sejarah',
    icon: BookOpen,
  },
  {
    title: 'Visi & Misi',
    description: 'Arah dan langkah organisasi yang menjadi acuan dalam menjalankan program serta kegiatan.',
    href: '/tentang/visi-misi',
    icon: Target,
  },
  {
    title: 'Struktur Organisasi',
    description: 'Susunan kepengurusan dan bidang kerja yang menjalankan roda organisasi sehari-hari.',
    href: '/tentang/struktur-organisasi',
    icon: Network,
  },
]

export function AboutSection() {
  return (
    <section className="py-12 md:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          kicker="Profil"
          title="Tentang Partai Golkar"
          subtitle="Partai Golkar merupakan salah satu partai politik di Indonesia. Portal ini menghimpun informasi dasar mengenai sejarah, visi dan misi, serta struktur organisasi sebagai bahan pengenalan bagi masyarakat."
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon
            return (
              <Link
                key={card.href}
                href={card.href}
                className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-primary text-primary-foreground">
                  <Icon className="size-[22px]" strokeWidth={2.2} aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold tracking-tight">{card.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{card.description}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground">
                  Pelajari
                  <ArrowUpRight
                    className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </Link>
            )
          })}
        </div>

        <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-relaxed text-muted-foreground">
            Ringkasan profil pada halaman ini masih berupa materi contoh dan perlu dilengkapi dengan dokumen resmi.
          </p>
          <Button
            nativeButton={false}
            render={<Link href="/tentang" />}
            className="h-11 shrink-0 rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground hover:bg-accent"
          >
            Kenali Lebih Jauh
            <ArrowRight className="size-4" aria-hidden />
          </Button>
        </div>
      </div>
    </section>
  )
}
