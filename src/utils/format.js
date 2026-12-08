export const formatDate = (iso) => {
  if (!iso) return '-'
  const [y, m, d] = iso.split('-')
  return `${d}/${m}/${y}`
}

export const formatFileSize = (bytes) => {
  if (!bytes) return '-'
  if (bytes >= 1048576) return `${(bytes / 1048576).toFixed(1)} MB`
  return `${Math.round(bytes / 1024)} KB`
}

/** slug_bm / slug_eng are UNIQUE in the schema; generated from the title. */
export const slugify = (text) =>
  (text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 150)

/** ENUM('draft','published','archived') on FATWA.status */
export const STATUS_LABEL = { draft: 'Draf', published: 'Diterbitkan', archived: 'Arkib' }
export const STATUS_CLASS = { draft: 'pill draft', published: 'pill', archived: 'pill arch' }
