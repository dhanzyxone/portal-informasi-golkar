export function PageHeader({
  kicker,
  title,
  description,
  children,
}: {
  kicker: string
  title: string
  description?: string
  children?: React.ReactNode
}) {
  return (
    <section className="border-b border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
        <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          <span aria-hidden className="h-1.5 w-6 rounded-full bg-primary" />
          {kicker}
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-balance sm:text-4xl md:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground">{description}</p>
        )}
        {children}
      </div>
    </section>
  )
}
