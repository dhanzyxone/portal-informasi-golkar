'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Dialog } from '@base-ui/react/dialog'
import {
  BarChart3,
  BookOpen,
  CalendarDays,
  Home,
  Images,
  Info,
  Lightbulb,
  Mail,
  Menu,
  Network,
  Newspaper,
  Target,
  X,
  type LucideIcon,
} from 'lucide-react'
import { Brand } from '@/components/brand'
import { findActiveHref, isPathActive } from '@/lib/site'
import { cn } from '@/lib/utils'

type DrawerLink = { label: string; href: string; icon: LucideIcon }

const bottomItems: DrawerLink[] = [
  { label: 'Beranda', href: '/', icon: Home },
  { label: 'Berita', href: '/berita', icon: Newspaper },
  { label: 'Kegiatan', href: '/kegiatan', icon: CalendarDays },
  { label: 'Galeri', href: '/galeri', icon: Images },
]

const drawerGroups: { heading: string; items: DrawerLink[] }[] = [
  {
    heading: 'Utama',
    items: [
      { label: 'Beranda', href: '/', icon: Home },
      { label: 'Berita', href: '/berita', icon: Newspaper },
      { label: 'Kegiatan', href: '/kegiatan', icon: CalendarDays },
      { label: 'Galeri', href: '/galeri', icon: Images },
    ],
  },
  {
    heading: 'Tentang Golkar',
    items: [
      { label: 'Tentang Golkar', href: '/tentang', icon: Info },
      { label: 'Sejarah', href: '/tentang/sejarah', icon: BookOpen },
      { label: 'Visi & Misi', href: '/tentang/visi-misi', icon: Target },
      { label: 'Struktur Organisasi', href: '/tentang/struktur-organisasi', icon: Network },
    ],
  },
  {
    heading: 'Lainnya',
    items: [
      { label: 'Program', href: '/program', icon: Lightbulb },
      { label: 'Live Count', href: '/live-count', icon: BarChart3 },
      { label: 'Kontak', href: '/kontak', icon: Mail },
    ],
  },
]

const allDrawerLinks = drawerGroups.flatMap((group) => group.items)

export function Navigation() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const pathname = usePathname()
  const activeDrawerHref = findActiveHref(allDrawerLinks, pathname)

  return (
    <>
      <nav
        aria-label="Navigasi bawah"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-16px_rgba(23,23,23,0.35)] backdrop-blur lg:hidden"
      >
        <ul className="mx-auto grid h-16 max-w-md grid-cols-5 px-2">
          {bottomItems.map((item) => {
            const active = isPathActive(item.href, pathname)
            const Icon = item.icon
            return (
              <li key={item.href} className="flex">
                <Link
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className="flex flex-1 flex-col items-center justify-center gap-1 rounded-xl text-[11px] leading-none outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span
                    className={cn(
                      'flex h-7 w-12 items-center justify-center rounded-full transition-colors',
                      active ? 'bg-primary text-primary-foreground' : 'text-muted-foreground',
                    )}
                  >
                    <Icon className="size-5" strokeWidth={active ? 2.4 : 2} aria-hidden />
                  </span>
                  <span className={cn(active ? 'font-semibold text-foreground' : 'font-medium text-muted-foreground')}>
                    {item.label}
                  </span>
                </Link>
              </li>
            )
          })}
          <li className="flex">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={drawerOpen}
              className="flex flex-1 flex-col items-center justify-center gap-1 rounded-xl text-[11px] leading-none outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span
                className={cn(
                  'flex h-7 w-12 items-center justify-center rounded-full transition-colors',
                  drawerOpen ? 'bg-primary text-primary-foreground' : 'text-muted-foreground',
                )}
              >
                <Menu className="size-5" strokeWidth={drawerOpen ? 2.4 : 2} aria-hidden />
              </span>
              <span
                className={cn(drawerOpen ? 'font-semibold text-foreground' : 'font-medium text-muted-foreground')}
              >
                Menu
              </span>
            </button>
          </li>
        </ul>
      </nav>

      <Dialog.Root open={drawerOpen} onOpenChange={setDrawerOpen}>
        <Dialog.Portal>
          <Dialog.Backdrop className="drawer-backdrop fixed inset-0 z-50 bg-ink/60 backdrop-blur-[2px]" />
          <Dialog.Popup className="drawer-popup fixed inset-y-0 left-0 z-50 flex w-[86vw] max-w-sm flex-col overflow-hidden bg-background shadow-2xl outline-none">
            <Dialog.Title className="sr-only">Menu navigasi</Dialog.Title>
            <Dialog.Description className="sr-only">
              Navigasi utama Portal Informasi Publik Partai Golkar.
            </Dialog.Description>

            <div className="flex items-center justify-between gap-3 border-b border-border bg-card px-4 py-4 pl-5">
              <Brand onClick={() => setDrawerOpen(false)} />
              <Dialog.Close
                aria-label="Tutup menu"
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="size-5" aria-hidden />
              </Dialog.Close>
            </div>

            <nav aria-label="Navigasi samping" className="flex-1 overflow-y-auto overscroll-contain px-3 py-5">
              {drawerGroups.map((group) => (
                <div key={group.heading} className="mb-6 last:mb-0">
                  <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    {group.heading}
                  </p>
                  <ul className="flex flex-col gap-0.5">
                    {group.items.map((item) => {
                      const active = activeDrawerHref === item.href
                      const Icon = item.icon
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setDrawerOpen(false)}
                            aria-current={active ? 'page' : undefined}
                            className={cn(
                              'group flex items-center gap-3 rounded-xl px-3 py-3 text-[15px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring',
                              active ? 'bg-secondary text-foreground' : 'text-charcoal hover:bg-secondary/70',
                            )}
                          >
                            <Icon
                              className={cn(
                                'size-5 shrink-0',
                                active ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground',
                              )}
                              aria-hidden
                            />
                            <span className="flex-1">{item.label}</span>
                            {active && <span aria-hidden className="size-2 rounded-full bg-primary" />}
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}

              <div className="mx-1 mt-6 rounded-2xl bg-secondary p-4">
                <p className="font-display text-sm font-bold text-foreground">Portal informasi publik</p>
                <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                  Konten pada situs ini masih berupa contoh dan dapat diperbarui dengan informasi resmi Partai Golkar.
                </p>
              </div>
            </nav>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  )
}
