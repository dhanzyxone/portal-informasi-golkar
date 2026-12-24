import { Info } from 'lucide-react'
import { cn } from '@/lib/utils'

export function SampleNotice({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'flex items-start gap-2.5 rounded-2xl border border-dashed border-border bg-card px-4 py-3 text-[13px] leading-relaxed text-muted-foreground',
        className,
      )}
    >
      <Info className="mt-0.5 size-4 shrink-0 text-foreground" aria-hidden />
      <p>{children}</p>
    </div>
  )
}
