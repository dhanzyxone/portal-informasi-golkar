import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { SampleNotice } from '@/components/sample-notice'
import { programIcons } from '@/components/home/programs-section'
import { getProgramList } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Program & Inisiatif',
  description: 'Bidang program dan inisiatif publik Partai Golkar untuk masyarakat.',
}

export default async function ProgramPage() {
  const items = await getProgramList()

  return (
    <>
      <PageHeader
        kicker="Program"
        title="Program & Inisiatif"
        description="Gambaran bidang program dan kegiatan publik yang dirancang untuk masyarakat."
      />
      <section className="py-8 md:py-12">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <SampleNotice className="mb-8">
            Seluruh informasi program pada halaman ini adalah contoh format. Kami tidak menampilkan program, capaian,
            atau klaim resmi hingga dokumen dan datanya tersedia untuk dipublikasikan.
          </SampleNotice>

          {items.length > 0 ? (
            <ul className="grid gap-5 lg:grid-cols-2">
              {items.map((item) => {
                const Icon = programIcons[item.ikon] ?? programIcons.pendidikan
                return (
                  <li key={item.slug}>
                    <article className="flex h-full flex-col rounded-3xl border border-border bg-card p-6 shadow-sm md:p-7">
                      <div className="flex items-start gap-4">
                        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground">
                          <Icon className="size-6" strokeWidth={2.2} aria-hidden />
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                              {item.bidang}
                            </span>
                            <span className="rounded-full border border-border px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                              Contoh
                            </span>
                          </div>
                          <h2 className="mt-1.5 font-display text-xl font-extrabold leading-snug tracking-tight text-pretty">
                            {item.title}
                          </h2>
                        </div>
                      </div>

                      <p className="mt-4 text-[15px] leading-relaxed text-charcoal">{item.description}</p>

                      {item.poin.length > 0 && (
                        <ul className="mt-5 space-y-2.5 border-t border-border pt-5">
                          {item.poin.map((poin) => (
                            <li key={poin} className="flex items-start gap-2.5 text-sm leading-relaxed text-charcoal">
                              <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                              {poin}
                            </li>
                          ))}
                        </ul>
                      )}
                    </article>
                  </li>
                )
              })}
            </ul>
          ) : (
            <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-12 text-center">
              <p className="font-display text-lg font-bold text-foreground">Belum ada program</p>
              <p className="mx-auto mt-1.5 max-w-sm text-sm leading-relaxed text-muted-foreground">
                Informasi program akan ditampilkan setelah tersedia.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
