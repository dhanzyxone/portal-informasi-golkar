import type { Metadata } from 'next'
import { NewsExplorer } from '@/components/news-explorer'
import { PageHeader } from '@/components/page-header'
import { SampleNotice } from '@/components/sample-notice'
import { getBeritaList } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Berita',
  description: 'Kabar terbaru seputar kegiatan, program, dan perkembangan organisasi Partai Golkar.',
}

export default async function BeritaPage() {
  const items = await getBeritaList()

  return (
    <>
      <PageHeader
        kicker="Berita"
        title="Berita & Informasi"
        description="Kabar terbaru seputar kegiatan, program, dan perkembangan organisasi Partai Golkar."
      />
      <section className="py-8 md:py-12">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <SampleNotice className="mb-8">
            Seluruh berita pada halaman ini adalah konten contoh untuk keperluan tampilan portal dan belum merupakan
            rilis resmi Partai Golkar.
          </SampleNotice>
          <NewsExplorer items={items} />
        </div>
      </section>
    </>
  )
}
