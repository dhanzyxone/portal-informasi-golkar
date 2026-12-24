import Link from 'next/link'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

type BrandProps = {
  className?: string
  tone?: 'light' | 'dark'
  showTagline?: boolean
  onClick?: () => void
}

export function Brand({ className, tone = 'light', showTagline = true, onClick }: BrandProps) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Golkar — kembali ke beranda"
      className={cn(
        'group flex min-w-0 items-center gap-2.5 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
        className,
      )}
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm overflow-hidden p-1.5">
        <img src="/logo.svg" alt="" className="size-full object-contain" />
      </span>
      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={cn(
            'font-display text-[19px] font-extrabold tracking-tight',
            tone === 'dark' ? 'text-ink-foreground' : 'text-foreground',
          )}
        >
          Golkar Padang
        </span>
        {showTagline && (
          <span
            className={cn(
              'mt-1 text-[10px] font-semibold uppercase leading-[1.45] tracking-[0.08em] sm:tracking-[0.12em]',
              tone === 'dark' ? 'text-ink-muted' : 'text-muted-foreground',
            )}
          >
            {site.tagline}
          </span>
        )}
      </span>
    </Link>
  )
}

export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn('grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground overflow-hidden p-1.5', className)}
    >
      <img src="/logo.svg" alt="" className="size-full object-contain" />
    </span>
  )
}
