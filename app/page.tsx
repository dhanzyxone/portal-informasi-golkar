import { AboutSection } from '@/components/home/about-section'
import { ElectionPreview } from '@/components/home/election-preview'
import { FeaturedNews } from '@/components/home/featured-news'
import { GallerySection } from '@/components/home/gallery-section'
import { Hero } from '@/components/home/hero'
import { LatestActivities } from '@/components/home/latest-activities'
import { ProgramsSection } from '@/components/home/programs-section'
import { getBeritaList, getGaleriList, getKegiatanList, getProgramList } from '@/lib/content'

export default async function HomePage() {
  const [berita, kegiatan, program, galeri] = await Promise.all([
    getBeritaList(),
    getKegiatanList(),
    getProgramList(),
    getGaleriList(),
  ])

  return (
    <>
      <Hero />
      <FeaturedNews items={berita} />
      <LatestActivities items={kegiatan} />
      <AboutSection />
      <ProgramsSection items={program} />
      <GallerySection items={galeri} />
      <ElectionPreview />
    </>
  )
}
