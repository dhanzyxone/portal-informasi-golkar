import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { SampleNotice } from '@/components/sample-notice'

export const metadata: Metadata = {
  title: 'Sejarah',
  description: 'Lini masa perjalanan Partai Golkar dari masa ke masa.',
}

const milestones = [
  {
    tahun: '1964',
    judul: 'Wadah awal Golongan Karya',
    teks: 'Golkar bermula dari wadah bersama golongan-golongan fungsional di Indonesia. Lengkapi keterangan ini dengan sumber dan tanggal resmi dari dokumen partai.',
  },
  {
    tahun: '1973',
    judul: 'Berdiri sebagai partai politik',
    teks: 'Golkar kemudian berkiprah sebagai partai politik dan turut serta dalam pemilihan umum. Detail peristiwa belum diisi pada halaman contoh ini.',
  },
  {
    tahun: '1999',
    judul: 'Era reformasi',
    teks: 'Reformasi mengubah lanskap kepartaian Indonesia. Bagian ini dapat diisi dengan penjelasan resmi mengenai peran dan penyesuaian organisasi pada masa tersebut.',
  },
  {
    tahun: '2004',
    judul: 'Pemilihan presiden secara langsung',
    teks: 'Indonesia menyelenggarakan pemilihan presiden secara langsung. Lengkapi peran partai pada periode ini dengan dokumen resmi.',
  },
  {
    tahun: 'Kini',
    judul: 'Menghadapi agenda ke depan',
    teks: 'Golkar terus berkiprah dalam kehidupan politik nasional. Bagian ini dapat diperbarui dengan program dan agenda terbaru.',
  },
]

export default function SejarahPage() {
  return (
    <>
      <PageHeader
        kicker="Tentang Golkar"
        title="Sejarah"
        description="Kerangka lini masa perjalanan organisasi. Setiap entri masih berupa materi contoh yang perlu diverifikasi."
      />

      <section className="py-8 md:py-12">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <Link
            href="/tentang"
            className="inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeft className="size-4" aria-hidden />
            Kembali ke Tentang Golkar
          </Link>

          <SampleNotice className="mt-6">
            Lini masa berikut adalah kerangka contoh. Lengkapi dan verifikasi setiap entri dengan dokumen resmi sebelum
            dipublikasikan sebagai sejarah resmi partai.
          </SampleNotice>

          <ol className="mt-10 space-y-0">
            {milestones.map((item, index) => (
              <li key={item.tahun} className="relative flex gap-5 pb-10 last:pb-0 sm:gap-7">
                <div className="flex flex-col items-center">
                  <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-primary font-display text-sm font-extrabold text-primary-foreground">
                    {item.tahun}
                  </span>
                  {index < milestones.length - 1 && (
                    <span aria-hidden className="mt-2 w-px flex-1 bg-border" />
                  )}
                </div>
                <div className="pt-1">
                  <h2 className="font-display text-xl font-extrabold leading-snug tracking-tight text-balance sm:text-2xl">
                    {item.judul}
                  </h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-pretty text-muted-foreground">{item.teks}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
