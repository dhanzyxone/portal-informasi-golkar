import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Target } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { SampleNotice } from '@/components/sample-notice'

export const metadata: Metadata = {
  title: 'Visi & Misi',
  description: 'Visi dan misi Partai Golkar sebagai arah dan acuan organisasi.',
}

const misi = [
  {
    judul: 'Penguatan organisasi',
    teks: 'Menata kelembagaan partai agar tertib, terbuka, dan melayani anggota serta masyarakat.',
  },
  {
    judul: 'Kesejahteraan masyarakat',
    teks: 'Mendorong kebijakan yang berpihak pada penciptaan lapangan kerja dan penguatan ekonomi kerakyatan.',
  },
  {
    judul: 'Pendidikan dan kaderisasi',
    teks: 'Menyiapkan kader yang berintegritas, kompeten, dan terhubung dengan kebutuhan masyarakat.',
  },
  {
    judul: 'Kebersamaan dalam keberagaman',
    teks: 'Menjaga persatuan nasional dengan menghormati perbedaan suku, agama, dan budaya.',
  },
]

export default function VisiMisiPage() {
  return (
    <>
      <PageHeader
        kicker="Tentang Golkar"
        title="Visi & Misi"
        description="Arah dan langkah organisasi yang menjadi acuan dalam menjalankan program serta kegiatan."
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
            Visi dan misi pada halaman ini adalah contoh. Ganti dengan rumusan resmi Partai Golkar sebelum
            dipublikasikan.
          </SampleNotice>

          <article className="mt-8 overflow-hidden rounded-3xl bg-ink p-7 text-ink-foreground md:p-10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-primary text-primary-foreground">
                <Target className="size-[22px]" strokeWidth={2.2} aria-hidden />
              </span>
              <h2 className="font-display text-xl font-extrabold tracking-tight sm:text-2xl">Visi</h2>
              <span className="ml-auto rounded-full border border-ink-muted/30 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-ink-muted">
                Contoh
              </span>
            </div>
            <p className="mt-5 font-display text-xl font-bold leading-snug tracking-tight text-balance text-ink-foreground sm:text-2xl">
              {'Terwujudnya masyarakat Indonesia yang maju, adil, dan sejahtera melalui pembangunan yang berkelanjutan.'}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              Rumusan di atas adalah contoh format pernyataan visi dan bukan kutipan resmi.
            </p>
          </article>

          <div className="mt-8">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="font-display text-2xl font-extrabold tracking-tight">Misi</h2>
              <span className="rounded-full border border-border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                Contoh
              </span>
            </div>

            <ol className="mt-5 grid gap-4 sm:grid-cols-2">
              {misi.map((item, index) => (
                <li key={item.judul} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-8 place-items-center rounded-lg bg-primary font-display text-sm font-extrabold text-primary-foreground">
                      {index + 1}
                    </span>
                    <h3 className="font-display text-base font-bold tracking-tight">{item.judul}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.teks}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  )
}
