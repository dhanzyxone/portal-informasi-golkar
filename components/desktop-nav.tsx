'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { desktopNav, isPathActive } from '@/lib/site'
import { cn } from '@/lib/utils'

export function DesktopNav() {
  const pathname = usePathname()

  return (
    <nav aria-label="Navigasi utama" className="ml-4 hidden items-center gap-0.5 lg:flex">
      {desktopNav.map((item) => {
        const active = isPathActive(item.href, pathname)
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'relative rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              active ? 'text-foreground' : 'text-muted-foreground hover:bg-secondary hover:text-foreground',
            )}
          >
            {item.label}
            {active && (
              <span aria-hidden className="absolute inset-x-3 -bottom-[15px] h-[3px] rounded-full bg-primary" />
            )}
          </Link>
        )
      })}
    </nav>
  )
}
