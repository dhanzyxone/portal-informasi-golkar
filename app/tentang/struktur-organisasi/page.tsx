import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { SampleNotice } from '@/components/sample-notice'

export const metadata: Metadata = {
  title: 'Struktur Organisasi',
  description: 'Susunan kepengurusan dan bidang kerja Partai Golkar.',
}

const pimpinan = [
  { jabatan: 'Dewan Pembina', keterangan: 'Nama belum diisi — contoh format' },
  { jabatan: 'Ketua Umum', keterangan: 'Nama belum diisi — contoh format' },
]

const pengurus = [
  { jabatan: 'Sekretaris Jenderal', keterangan: 'Nama belum diisi' },
  { jabatan: 'Bendahara Umum', keterangan: 'Nama belum diisi' },
]

const bidang = [
  { nama: 'Organisasi & Keanggotaan', keterangan: 'Bidang — contoh' },
  { nama: 'Kebijakan Publik', keterangan: 'Bidang — contoh' },
  { nama: 'Komunikasi & Informasi', keterangan: 'Bidang — contoh' },
  { nama: 'Ekonomi & UMKM', keterangan: 'Bidang — contoh' },
]

export default function StrukturOrganisasiPage() {
  return (
    <>
      <PageHeader
        kicker="Tentang Golkar"
        title="Struktur Organisasi"
        description="Susunan kepengurusan dan bidang kerja yang menjalankan roda organisasi."
      />

      <section className="py-8 md:py-12">
        <div className="mx-auto max-w-4xl px-4 md:px-6">
          <Link
            href="/tentang"
            className="inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeft className="size-4" aria-hidden />
            Kembali ke Tentang Golkar
          </Link>

          <SampleNotice className="mt-6">
            Bagan berikut adalah contoh format struktur organisasi. Nama pengurus dan susunan resmi belum diisi.
          </SampleNotice>

          <figure className="mt-8 rounded-3xl border border-border bg-card p-6 shadow-sm md:p-10">
            <div className="flex flex-col items-center">
              <ul className="flex flex-col items-center gap-3">
                {pimpinan.map((item) => (
                  <li key={item.jabatan} className="flex flex-col items-center">
                    <div className="w-full min-w-[240px] rounded-2xl border border-border bg-background px-6 py-4 text-center shadow-sm sm:min-w-[300px]">
                      <p className="font-display text-base font-extrabold tracking-tight text-foreground sm:text-lg">
                        {item.jabatan}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">{item.keterangan}</p>
                    </div>
                    <span aria-hidden className="mt-3 h-6 w-px bg-border" />
                  </li>
                ))}
              </ul>

              <ul className="grid w-full gap-3 sm:grid-cols-2">
                {pengurus.map((item) => (
                  <li
                    key={item.jabatan}
                    className="rounded-2xl border border-border bg-background px-5 py-4 text-center shadow-sm"
                  >
                    <p className="font-display text-[15px] font-bold tracking-tight text-foreground">{item.jabatan}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{item.keterangan}</p>
                  </li>
                ))}
              </ul>

              <span aria-hidden className="my-4 h-6 w-px bg-border" />

              <ul className="grid w-full gap-3 sm:grid-cols-2">
                {bidang.map((item) => (
                  <li key={item.nama} className="rounded-2xl border border-dashed border-border bg-background p-5">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                      {item.keterangan}
                    </span>
                    <p className="mt-1.5 font-display text-[15px] font-bold leading-snug tracking-tight text-foreground">
                      {item.nama}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <figcaption className="mt-8 border-t border-border pt-5 text-xs leading-relaxed text-muted-foreground">
              Bagan contoh: jenjang pembina dan pimpinan, pengurus harian, lalu bidang-bidang kerja. Perbarui susunan
              sesuai kepengurusan resmi.
            </figcaption>
          </figure>
        </div>
      </section>
    </>
  )
}
