import Link from 'next/link'
import { Search } from 'lucide-react'
import { Brand } from '@/components/brand'
import { DesktopNav } from '@/components/desktop-nav'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 md:px-6">
        <Brand className="shrink-0" />
        <DesktopNav />
        <Link
          href="/berita"
          aria-label="Cari berita"
          className="ml-auto inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-card text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Search className="size-5" aria-hidden />
        </Link>
      </div>
    </header>
  )
}
