import type { Metadata } from 'next'
import { ActivityExplorer } from '@/components/activity-explorer'
import { PageHeader } from '@/components/page-header'
import { SampleNotice } from '@/components/sample-notice'
import { getKegiatanList } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Kegiatan',
  description: 'Jadwal, dokumentasi, dan catatan kegiatan organisasi Partai Golkar bersama masyarakat.',
}

export default async function KegiatanPage() {
  const items = await getKegiatanList()

  return (
    <>
      <PageHeader
        kicker="Kegiatan"
        title="Kegiatan & Agenda"
        description="Jadwal, dokumentasi, dan catatan kegiatan organisasi bersama masyarakat."
      />
      <section className="py-8 md:py-12">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <SampleNotice className="mb-8">
            Daftar kegiatan pada halaman ini adalah konten contoh. Jadwal, lokasi, dan detail kegiatan resmi akan
            diperbarui melalui dashboard konten.
          </SampleNotice>
          <ActivityExplorer items={items} />
        </div>
      </section>
    </>
  )
}
