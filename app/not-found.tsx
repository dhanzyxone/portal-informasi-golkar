import Link from 'next/link'
import { ArrowLeft, Home } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center md:px-6">
      <p className="font-display text-6xl font-extrabold tracking-tight text-foreground">
        <span className="relative inline-block">
          <span aria-hidden className="absolute inset-x-[-0.08em] bottom-[0.1em] h-[0.3em] -rotate-1 rounded-sm bg-primary" />
          <span className="relative">404</span>
        </span>
      </p>
      <h1 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-balance sm:text-3xl">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
        Halaman yang Anda cari tidak tersedia atau telah dipindahkan. Silakan kembali ke beranda atau telusuri berita
        terbaru.
      </p>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Home className="size-4" aria-hidden />
          Kembali ke Beranda
        </Link>
        <Link
          href="/berita"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-card px-5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Lihat Berita
        </Link>
      </div>
    </section>
  )
}
