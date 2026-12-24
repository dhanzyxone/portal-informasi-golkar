import type { Metadata } from 'next'
import { GalleryGrid } from '@/components/gallery-grid'
import { PageHeader } from '@/components/page-header'
import { SampleNotice } from '@/components/sample-notice'
import { getGaleriList } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Galeri',
  description: 'Dokumentasi kegiatan, aktivitas organisasi, dan keterlibatan masyarakat bersama Partai Golkar.',
}

export default async function GaleriPage() {
  const items = await getGaleriList()

  return (
    <>
      <PageHeader
        kicker="Galeri"
        title="Dokumentasi Kegiatan"
        description="Kumpulan foto kegiatan, aktivitas organisasi, dan keterlibatan masyarakat."
      />
      <section className="py-8 md:py-12">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <SampleNotice className="mb-8">
            Foto pada galeri ini adalah ilustrasi. Ganti dengan dokumentasi resmi kegiatan melalui dashboard konten.
          </SampleNotice>
          <GalleryGrid items={items} />
        </div>
      </section>
    </>
  )
}
