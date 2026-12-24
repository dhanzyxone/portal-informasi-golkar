import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, BookOpen, Network, Target } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { SampleNotice } from '@/components/sample-notice'

export const metadata: Metadata = {
  title: 'Tentang Golkar',
  description: 'Pengenalan Partai Golkar: sejarah, visi dan misi, serta struktur organisasi.',
}

const cards = [
  {
    title: 'Sejarah',
    description: 'Lini masa perjalanan organisasi dari masa ke masa.',
    href: '/tentang/sejarah',
    icon: BookOpen,
  },
  {
    title: 'Visi & Misi',
    description: 'Arah dan langkah yang menjadi acuan organisasi.',
    href: '/tentang/visi-misi',
    icon: Target,
  },
  {
    title: 'Struktur Organisasi',
    description: 'Susunan kepengurusan dan bidang kerja organisasi.',
    href: '/tentang/struktur-organisasi',
    icon: Network,
  },
]

export default function TentangPage() {
  return (
    <>
      <PageHeader
        kicker="Profil"
        title="Tentang Partai Golkar"
        description="Informasi pengenalan mengenai Partai Golkar: perjalanan sejarah, visi dan misi, serta struktur organisasi."
      />

      <section className="py-10 md:py-14">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <SampleNotice>
            Materi pada halaman profil ini adalah konten contoh untuk keperluan tampilan. Lengkapi dengan dokumen dan
            keterangan resmi Partai Golkar sebelum dipublikasikan.
          </SampleNotice>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-center">
            <div className="space-y-4 text-[15px] leading-relaxed text-pretty text-charcoal md:text-base">
              <h1 color='yellow'><b>Mengenal Golkar Kota Padang</b>
              </h1>
                <p>
              Partai Golongan Karya (Golkar) merupakan salah satu partai politik di Indonesia yang memiliki perjalanan panjang dalam kehidupan demokrasi dan pembangunan nasional. Di Kota Padang, Partai Golkar hadir melalui Dewan Pimpinan Daerah (DPD) Partai Golkar Kota Padang sebagai bagian dari struktur organisasi partai di tingkat daerah.
              </p>
              <p>
              DPD Partai Golkar Kota Padang menjadi wadah koordinasi organisasi, konsolidasi kepengurusan, kaderisasi, serta pelaksanaan berbagai kegiatan kepartaian di wilayah Kota Padang.
              </p>
              <p>
             Melalui struktur organisasi yang menjangkau berbagai tingkatan wilayah, Golkar Kota Padang menjalankan aktivitas organisasi sekaligus membangun komunikasi dengan masyarakat melalui kegiatan, pertemuan, dan berbagai agenda kemasyarakatan.
              </p>
              <p>

              </p>

               <h1 color='yellow'><b>Kepemimpinan dan Kepengurusan</b></h1>
               <p>
             DPD Partai Golkar Kota Padang saat ini dipimpin oleh M. Iqra Chissa Putra, yang kembali terpilih sebagai Ketua untuk periode lima tahun berikutnya melalui Musyawarah Daerah (Musda) XI pada Februari 2026.
            </p>
                <p>
             Kepengurusan DPD Golkar Kota Padang menjadi bagian penting dalam mengoordinasikan kegiatan organisasi, memperkuat konsolidasi kader, dan menjalankan agenda partai di tingkat kota.
                </p>
                <p>
              Berdasarkan data kepengurusan yang tercatat pada KPU, struktur inti terdiri atas:
               </p>
        
            </div>
            <figure>
              <div className="relative aspect-[3/2] overflow-hidden rounded-3xl bg-secondary shadow-sm">
                <Image
                  src="/images/iqra.jpg"
                  alt="Suasana warga mengikuti pertemuan komunitas di sebuah pendopo — foto ilustrasi."
                  fill
                  sizes="(min-width: 1024px) 480px, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2 text-xs text-muted-foreground">
                Iqra Chisa - Ketua Umum Golkar Padang.
              </figcaption>
            </figure>
          </div>

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card) => {
              const Icon = card.icon
              return (
                <li key={card.href}>
                  <Link
                    href={card.href}
                    className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="grid size-11 place-items-center rounded-xl bg-primary text-primary-foreground">
                      <Icon className="size-[22px]" strokeWidth={2.2} aria-hidden />
                    </span>
                    <h2 className="mt-5 font-display text-lg font-bold tracking-tight">{card.title}</h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{card.description}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground">
                      Buka halaman
                      <ArrowUpRight
                        className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden
                      />
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>
    </>
  )
}
