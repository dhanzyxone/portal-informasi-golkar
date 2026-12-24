function parseDate(date: string) {
  const parsed = /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(`${date}T00:00:00`) : new Date(date)
  return Number.isNaN(parsed.getTime()) ? null : parsed
}

export function formatTanggal(date?: string | null) {
  if (!date) return ''
  const parsed = parseDate(date)
  if (!parsed) return date
  return parsed.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
}

export function formatTanggalPendek(date?: string | null) {
  if (!date) return ''
  const parsed = parseDate(date)
  if (!parsed) return date
  return parsed.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function tanggalParts(date?: string | null) {
  const parsed = date ? parseDate(date) : null
  if (!parsed) return { hari: '', bulan: '', tahun: '' }
  return {
    hari: parsed.toLocaleDateString('id-ID', { day: '2-digit' }),
    bulan: parsed.toLocaleDateString('id-ID', { month: 'short' }),
    tahun: parsed.toLocaleDateString('id-ID', { year: 'numeric' }),
  }
}
