/**
 * Thin API layer. Every function maps to one table of the database design
 * (Section 4 of the Database Design Report).
 *
 * While the backend is not ready, USE_MOCK serves the sample data in
 * src/data/mockData.js so the interface can be demonstrated. Define
 * VITE_API_URL in .env to switch to the real endpoints — no component
 * code needs to change.
 */
import * as mock from '../data/mockData.js'

const BASE = import.meta.env.VITE_API_URL || '/api'
export const USE_MOCK = !import.meta.env.VITE_API_URL

const delay = (ms = 200) => new Promise((r) => setTimeout(r, ms))

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    ...options,
    body: options.body ? JSON.stringify(options.body) : undefined
  })
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`)
  return res.status === 204 ? null : res.json()
}

/* ---------------------------------------------------------------- FATWA */
export async function listFatwa(params = {}) {
  if (USE_MOCK) { await delay(); return mock.filterFatwa(params) }
  const qs = new URLSearchParams(
    Object.entries(params).filter(([, v]) => v !== '' && v != null)
  )
  return request(`/fatwa?${qs}`)
}

export async function getFatwaBySlug(slug) {
  if (USE_MOCK) { await delay(); return mock.findFatwaBySlug(slug) }
  return request(`/fatwa/slug/${slug}`)
}

export async function getFatwa(id) {
  if (USE_MOCK) { await delay(); return mock.findFatwa(Number(id)) }
  return request(`/fatwa/${id}`)
}

/** POST creates, PUT updates. The payload carries the FATWA row plus the
 *  junction rows (tag_ids, scholars, reference_ids), the child rows
 *  (documents, related) and the 1:1 SEO_METADATA record. */
export async function saveFatwa(payload) {
  if (USE_MOCK) { await delay(400); return { ...payload, fatwa_id: payload.fatwa_id || 999 } }
  return payload.fatwa_id
    ? request(`/fatwa/${payload.fatwa_id}`, { method: 'PUT', body: payload })
    : request('/fatwa', { method: 'POST', body: payload })
}

export async function deleteFatwa(id) {
  if (USE_MOCK) { await delay(); return null }
  return request(`/fatwa/${id}`, { method: 'DELETE' })
}

/* ------------------------------------------------ master / reference tables */
export async function listCategories() {
  if (USE_MOCK) { await delay(120); return mock.categories }
  return request('/category')
}
export async function saveCategory(payload) {
  if (USE_MOCK) { await delay(300); return payload }
  return payload.category_id
    ? request(`/category/${payload.category_id}`, { method: 'PUT', body: payload })
    : request('/category', { method: 'POST', body: payload })
}

export async function listTags() {
  if (USE_MOCK) { await delay(120); return mock.tags }
  return request('/tag')
}

export async function listMeetings() {
  if (USE_MOCK) { await delay(120); return mock.meetings }
  return request('/meeting')
}
export async function saveMeeting(payload) {
  if (USE_MOCK) { await delay(300); return payload }
  return payload.meeting_id
    ? request(`/meeting/${payload.meeting_id}`, { method: 'PUT', body: payload })
    : request('/meeting', { method: 'POST', body: payload })
}

export async function listScholars() {
  if (USE_MOCK) { await delay(120); return mock.scholars }
  return request('/scholar')
}

export async function listReferences() {
  if (USE_MOCK) { await delay(120); return mock.references }
  return request('/reference')
}

export async function listEditors() {
  if (USE_MOCK) { await delay(120); return mock.editors }
  return request('/editor')
}

/* -------------------------------------------------------------- DOCUMENT */
export async function uploadDocument(fatwaId, file) {
  if (USE_MOCK) {
    await delay(400)
    return {
      document_id: Date.now(), fatwa_id: fatwaId,
      document_title: file.name, document_type: 'PDF',
      file_name: file.name, file_url: '#',
      mime_type: file.type, file_size: file.size
    }
  }
  const form = new FormData()
  form.append('file', file)
  form.append('fatwa_id', fatwaId)
  const res = await fetch(`${BASE}/document`, { method: 'POST', body: form, credentials: 'include' })
  if (!res.ok) throw new Error('Muat naik dokumen gagal')
  return res.json()
}
