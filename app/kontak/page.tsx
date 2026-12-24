import type { Metadata } from 'next'
import { AtSign, Camera, CirclePlay, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { SampleNotice } from '@/components/sample-notice'
import { kontak, sosialMedia } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Kontak',
  description: 'Informasi kontak sekretariat dan kanal resmi Partai Golkar.',
}

const socialIcons = {
  Instagram: Camera,
  YouTube: CirclePlay,
  X: AtSign,
  Facebook: MessageCircle,
}

const kontakItems = [
  { label: 'Alamat sekretariat', value: kontak.alamat, icon: MapPin },
  { label: 'Telepon', value: kontak.telepon, icon: Phone },
  { label: 'Email', value: kontak.email, icon: Mail },
  { label: 'Jam layanan', value: kontak.jamLayanan, icon: Clock },
]

export default function KontakPage() {
  return (
    <>
      <PageHeader
        kicker="Kontak"
        title="Hubungi Kami"
        description="Informasi kontak sekretariat dan kanal komunikasi resmi Partai Golkar."
      />

      <section className="py-8 md:py-12">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <SampleNotice>
            Detail kontak dan tautan media sosial pada halaman ini masih berupa placeholder. Isi dengan informasi
            sekretariat dan akun resmi sebelum dipublikasikan.
          </SampleNotice>

          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {kontakItems.map((item) => {
              const Icon = item.icon
              return (
                <li key={item.label} className="flex items-start gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
                    <Icon className="size-[22px]" strokeWidth={2.2} aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                      {item.label}
                    </h2>
                    <p className="mt-1.5 font-display text-base font-bold leading-snug text-foreground">{item.value}</p>
                  </div>
                </li>
              )
            })}
          </ul>

          <div className="mt-8 rounded-3xl bg-ink p-6 text-ink-foreground md:p-8">
            <h2 className="font-display text-xl font-extrabold tracking-tight">Media sosial</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted">
              Kanal media sosial resmi belum ditautkan. Daftar berikut adalah placeholder untuk diisi dengan akun resmi.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {sosialMedia.map((item) => {
                const Icon = socialIcons[item.label as keyof typeof socialIcons] ?? AtSign
                return (
                  <li
                    key={item.label}
                    className="flex items-center gap-3 rounded-2xl border border-ink-muted/25 px-4 py-3.5"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
                      <Icon className="size-[18px]" strokeWidth={2.2} aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-ink-foreground">{item.label}</p>
                      <p className="truncate text-xs text-ink-muted">{item.handle}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
