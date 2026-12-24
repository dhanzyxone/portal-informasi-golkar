export const site = {
  name: 'Golkar Padang',
  fullName: 'Partai Golkar',
  tagline: 'Suara Informasi, Kegiatan & Organisasi',
  description:
    'Portal informasi publik Partai Golkar: berita, kegiatan, program, dokumentasi, dan informasi pemilu untuk masyarakat.',
}

export type NavItem = { label: string; href: string }

export const desktopNav: NavItem[] = [
  { label: 'Beranda', href: '/' },
  { label: 'Tentang', href: '/tentang' },
  { label: 'Berita', href: '/berita' },
  { label: 'Kegiatan', href: '/kegiatan' },
  { label: 'Program', href: '/program' },
  { label: 'Galeri', href: '/galeri' },
  { label: 'Live Count', href: '/live-count' },
  { label: 'Kontak', href: '/kontak' },
]

export const footerNav: { heading: string; items: NavItem[] }[] = [
  {
    heading: 'Informasi',
    items: [
      { label: 'Berita', href: '/berita' },
      { label: 'Kegiatan', href: '/kegiatan' },
      { label: 'Program', href: '/program' },
      { label: 'Galeri', href: '/galeri' },
    ],
  },
  {
    heading: 'Tentang',
    items: [
      { label: 'Tentang Golkar', href: '/tentang' },
      { label: 'Sejarah', href: '/tentang/sejarah' },
      { label: 'Visi & Misi', href: '/tentang/visi-misi' },
      { label: 'Struktur Organisasi', href: '/tentang/struktur-organisasi' },
    ],
  },
]

// Placeholder contact details. Replace with verified secretariat information.
export const kontak = {
  alamat: 'Alamat kantor sekretariat — placeholder',
  telepon: '(021) 000-0000 — placeholder',
  email: 'info@contoh-golkar.id — placeholder',
  jamLayanan: 'Senin–Jumat, 09.00–16.00 WIB — placeholder',
}

export const sosialMedia = [
  { label: 'Instagram', handle: '@golkar — placeholder' },
  { label: 'YouTube', handle: 'Golkar — placeholder' },
  { label: 'X', handle: '@golkar — placeholder' },
  { label: 'Facebook', handle: 'Partai Golkar — placeholder' },
]

export function isPathActive(href: string, pathname: string) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function findActiveHref(items: NavItem[], pathname: string) {
  return items
    .filter((item) => isPathActive(item.href, pathname))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href
}
