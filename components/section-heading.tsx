import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export function ArrowLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        'group/link inline-flex items-center gap-1.5 text-sm font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4 transition-colors hover:decoration-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        className,
      )}
    >
      {children}
      <ArrowUpRight className="size-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" aria-hidden />
    </Link>
  )
}

type SectionHeadingProps = {
  kicker: string
  title: string
  subtitle?: string
  action?: { label: string; href: string }
  className?: string
}

export function SectionHeading({ kicker, title, subtitle, action, className }: SectionHeadingProps) {
  return (
    <div className={cn('flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between', className)}>
      <div className="max-w-2xl">
        <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          <span aria-hidden className="size-2 rounded-full bg-primary" />
          {kicker}
        </p>
        <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-balance sm:text-3xl">{title}</h2>
        {subtitle && <p className="mt-2 text-[15px] leading-relaxed text-pretty text-muted-foreground">{subtitle}</p>}
      </div>
      {action && (
        <ArrowLink href={action.href} className="shrink-0 self-start sm:self-auto sm:pb-1">
          {action.label}
        </ArrowLink>
      )}
    </div>
  )
}
