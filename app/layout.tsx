import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import { Navigation } from '@/components/navigation'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  weight: ['500', '600', '700', '800'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Portal Informasi Publik Partai Golkar',
    template: '%s — Portal Informasi Golkar',
  },
  description:
    'Portal informasi publik Partai Golkar: berita, kegiatan, program, dokumentasi kegiatan, dan informasi pemilu.',
  applicationName: 'Portal Informasi Golkar',
  icons: {
    icon: '/logo.svg',
    apple: '/logo.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    siteName: 'Portal Informasi Golkar',
    title: 'Portal Informasi Publik Partai Golkar',
    description:
      'Temukan informasi, kegiatan, program, dan perkembangan organisasi Partai Golkar.',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f5c400',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${jakarta.variable} bg-background`}>
      <body className="font-sans antialiased">
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-primary-foreground"
        >
          Lewati ke konten utama
        </a>
        <SiteHeader />
        <div id="konten" className="flex min-h-dvh flex-col pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
        <Navigation />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
