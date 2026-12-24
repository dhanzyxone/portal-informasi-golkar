import type { Metadata } from 'next'
import { CalendarDays, Clock, Info, Landmark } from 'lucide-react'
import { PageHeader } from '@/components/page-header'

export const metadata: Metadata = {
  title: 'Live Count — Informasi Pemilu',
  description:
    'Pratinjau halaman informasi pemilu Partai Golkar. Seluruh data yang ditampilkan adalah simulasi berlabel DEMO dan bukan hasil resmi.',
}

const infoPemilu = [
  { label: 'Tahun pemilu', value: '2029', icon: CalendarDays },
  { label: 'Jenis pemilu', value: 'Pemilu Legislatif & Pilpres', icon: Landmark },
  { label: 'Sumber data', value: 'Belum terhubung — data contoh (DEMO)', icon: Info },
  { label: 'Status pembaruan', value: 'DEMO — statis, tidak diperbarui', icon: Clock },
]

const demoWilayah = [
  { label: 'Wilayah A — contoh', value: 42 },
  { label: 'Wilayah B — contoh', value: 31 },
  { label: 'Wilayah C — contoh', value: 18 },
  { label: 'Wilayah D — contoh', value: 9 },
]

const rencanaFitur = [
  'Tampilan perolehan data per wilayah setelah sumber resmi terhubung.',
  'Status pembaruan data beserta waktu sinkronisasi terakhir.',
  'Tautan ke sumber data resmi yang digunakan.',
  'Riwayat pembaruan agar masyarakat dapat menelusuri perubahan data.',
]

export default function LiveCountPage() {
  return (
    <>
      <PageHeader
        kicker="Live Count"
        title="Informasi Pemilu"
        description="Pusat informasi pemilu dan pratinjau penghitungan suara. Seluruh data pada halaman ini adalah simulasi berlabel DEMO."
      />

      <section className="py-8 md:py-12">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div
            role="note"
            className="flex items-start gap-3 rounded-2xl border border-primary bg-primary/15 px-4 py-4 md:px-5"
          >
            <Info className="mt-0.5 size-5 shrink-0 text-foreground" aria-hidden />
            <p className="text-sm leading-relaxed text-charcoal">
              <strong className="font-semibold text-foreground">Simulasi (DEMO).</strong> Halaman ini belum terhubung
              ke sumber data resmi. Angka dan status di bawah adalah data contoh, bukan hasil resmi pemilu, dan tidak
              dapat dijadikan acuan.
            </p>
          </div>

          <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {infoPemilu.map((row) => {
              const Icon = row.icon
              return (
                <div key={row.label} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                  <dt className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    <Icon className="size-4 text-foreground" aria-hidden />
                    {row.label}
                  </dt>
                  <dd className="mt-2 font-display text-[17px] font-bold leading-snug text-foreground">{row.value}</dd>
                </div>
              )
            })}
          </dl>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.45fr_1fr]">
            <section
              aria-labelledby="pratinjau-dasbor"
              className="rounded-3xl border border-border bg-card p-6 shadow-sm md:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 id="pratinjau-dasbor" className="font-display text-xl font-extrabold tracking-tight">
                  Pratinjau dasbor penghitungan
                </h2>
                <span className="rounded-full bg-primary px-2.5 py-1 text-[11px] font-bold uppercase leading-none tracking-[0.1em] text-primary-foreground">
                  DEMO
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Angka berikut adalah simulasi untuk memperlihatkan bagaimana data akan disajikan setelah sumber resmi
                tersedia.
              </p>

              <ul className="mt-6 space-y-5">
                {demoWilayah.map((row) => (
                  <li key={row.label}>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-sm font-semibold text-foreground">{row.label}</span>
                      <span className="font-display text-sm font-bold tabular-nums text-foreground">
                        {row.value}%{' '}
                        <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground">
                          DEMO
                        </span>
                      </span>
                    </div>
                    <div
                      className="mt-2 h-2.5 overflow-hidden rounded-full bg-secondary"
                      role="img"
                      aria-label={`Simulasi ${row.label}: ${row.value} persen (DEMO)`}
                    >
                      <div className="h-full rounded-full bg-primary" style={{ width: `${row.value}%` }} />
                    </div>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
                Nama wilayah pada simulasi ini bersifat generik. Tidak ada data wilayah atau konstituen yang
                ditampilkan.
              </p>
            </section>

            <aside className="rounded-3xl bg-ink p-6 text-ink-foreground md:p-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">Rencana tampilan</p>
              <h2 className="mt-2 font-display text-xl font-extrabold tracking-tight">
                Setelah sumber resmi terhubung
              </h2>
              <ul className="mt-5 space-y-4">
                {rencanaFitur.map((fitur) => (
                  <li key={fitur} className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted">
                    <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                    {fitur}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-ink-muted/25 pt-5 text-xs leading-relaxed text-ink-muted">
                Halaman ini akan diperbarui setelah sumber data resmi ditetapkan dan terhubung. Sampai saat itu, tidak
                ada hasil pemilu yang ditampilkan di portal ini.
              </p>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
