import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, CalendarDays } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 pb-12 pt-8 md:px-6 md:pb-16 md:pt-12 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pb-20 lg:pt-16">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal">
            <span aria-hidden className="size-1.5 rounded-full bg-primary" />
            Portal Informasi Publik
          </p>
          <h1 className="mt-5 font-display text-[2.5rem] font-extrabold leading-[1.06] tracking-[-0.02em] text-balance sm:text-5xl lg:text-[3.5rem]">
            Mengenal Lebih Dekat{' '}
            <span className="relative inline-block">
              <span
                aria-hidden
                className="absolute inset-x-[-0.06em] bottom-[0.08em] h-[0.34em] -rotate-1 rounded-sm bg-primary"
              />
              <span className="relative">Partai Golkar Padang</span>
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            Temukan informasi, kegiatan, program, dan perkembangan organisasi Partai Golkar.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              nativeButton={false}
              render={<Link href="#informasi-terbaru" />}
              className="h-12 rounded-xl bg-primary px-6 text-[15px] font-bold text-primary-foreground hover:bg-accent"
            >
              Jelajahi Informasi
              <ArrowRight className="size-4" aria-hidden />
            </Button>
            <Button
              nativeButton={false}
              render={<Link href="/kegiatan" />}
              variant="outline"
              className="h-12 rounded-xl border-border bg-card px-6 text-[15px] font-semibold text-foreground hover:bg-secondary"
            >
              <CalendarDays className="size-4" aria-hidden />
              Lihat Kegiatan
            </Button>
          </div>
        </div>

        <figure>
          <div className="relative overflow-hidden rounded-3xl bg-secondary shadow-sm">
            <Image
              src="/images/hero.jpg"
              alt="Suasana warga mengikuti pertemuan komunitas di sebuah pendopo — foto ilustrasi."
              width={1248}
              height={832}
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="aspect-[4/3] w-full object-cover lg:aspect-[5/4]"
            />
          </div>
          <figcaption className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
            <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
            Foto ilustrasi — dapat diganti dengan dokumentasi resmi kegiatan.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
