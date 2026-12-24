import Link from 'next/link'
import { AtSign, Camera, CirclePlay, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Brand } from '@/components/brand'
import { footerNav, kontak, site, sosialMedia } from '@/lib/site'

const socialIcons = {
  Instagram: Camera,
  YouTube: CirclePlay,
  X: AtSign,
  Facebook: MessageCircle,
}

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
          <div>
            <Brand tone="dark" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-muted">{site.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {sosialMedia.map((item) => {
                const Icon = socialIcons[item.label as keyof typeof socialIcons] ?? AtSign
                return (
                  <span
                    key={item.label}
                    className="inline-flex items-center gap-2 rounded-full border border-ink-muted/30 px-3 py-1.5 text-xs font-medium text-ink-muted"
                    title={`${item.label}: ${item.handle}`}
                  >
                    <Icon className="size-4" aria-hidden />
                    {item.label}
                  </span>
                )
              })}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-ink-muted">
              Akun media sosial resmi belum ditautkan — placeholder.
            </p>
          </div>

          {footerNav.map((group) => (
            <div key={group.heading}>
              <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-ink-foreground">
                {group.heading}
              </h2>
              <ul className="mt-4 flex flex-col gap-3">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-ink-muted transition-colors hover:text-ink-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-ink-foreground">Kontak</h2>
            <ul className="mt-4 flex flex-col gap-3.5 text-sm text-ink-muted">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                <span>{kontak.alamat}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                <span>{kontak.telepon}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                <span>{kontak.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                <span>{kontak.jamLayanan}</span>
              </li>
            </ul>
            <Link
              href="/kontak"
              className="mt-5 inline-flex items-center text-sm font-semibold text-ink-foreground underline decoration-primary decoration-2 underline-offset-4 transition-colors hover:decoration-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Buka halaman kontak
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-ink-muted/25 pt-6 text-xs leading-relaxed text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.fullName}. Seluruh hak cipta dilindungi.</p>
          <p>Konten dan foto pada situs ini bersifat contoh dan ilustrasi, bukan rilis resmi.</p>
        </div>
      </div>
    </footer>
  )
}
