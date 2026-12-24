import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const infoRows = [
  { label: 'Tahun pemilu', value: '2029' },
  { label: 'Jenis pemilu', value: 'Pemilu Legislatif & Pilpres' },
  { label: 'Sumber data', value: 'Belum terhubung (DEMO)' },
  { label: 'Status pembaruan', value: 'Tidak diperbarui — DEMO', live: false },
]

export function ElectionPreview() {
  return (
    <section className="border-y border-border bg-card py-12 md:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          kicker="Live Count"
          title="Informasi Pemilu"
          subtitle="Pusat informasi dan pratinjau penghitungan suara. Data yang ditampilkan masih berupa simulasi berlabel DEMO."
        />

        <div className="mt-8 overflow-hidden rounded-3xl bg-ink text-ink-foreground">
          <div className="grid gap-8 p-6 md:p-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-primary px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-primary-foreground">
                  DEMO
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Pratinjau halaman
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-tight text-balance sm:text-3xl">
                Pusat Informasi Pemilu 2029
              </h3>
              <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-ink-muted">
                Halaman Live Count disiapkan untuk menampilkan informasi pemilu secara terukur. Sumber data resmi belum
                terhubung, sehingga seluruh angka pada halaman tersebut bersifat simulasi.
              </p>
              <Link
                href="/live-count"
                className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
              >
                Buka Live Count
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>

            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink-muted/25 bg-ink-muted/25">
              {infoRows.map((row) => (
                <div key={row.label} className="bg-ink p-4 sm:p-5">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">{row.label}</dt>
                  <dd className="mt-1.5 flex items-start gap-2 font-display text-[15px] font-bold leading-snug sm:text-base">
                    {row.live === false && (
                      <span aria-hidden className="mt-1.5 size-2 shrink-0 rounded-full bg-primary" />
                    )}
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
