import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import * as api from '../api/client.js'
import StatusPill from '../components/StatusPill.jsx'
import Pagination from '../components/Pagination.jsx'
import { formatDate } from '../utils/format.js'

const PER_PAGE = 10

/** IF-07 — admin fatwa management list. Filters map to category_id,
 *  meeting_id and the status ENUM. */
export default function AdminFatwaListPage() {
  const navigate = useNavigate()
  const [searchInput, setSearchInput] = useState('')
  const [filters, setFilters] = useState({ search: '', category_id: '', meeting_id: '', status: '' })
  const [page, setPage] = useState(1)

  const [categories, setCategories] = useState([])
  const [meetings, setMeetings] = useState([])
  const [result, setResult] = useState({ data: [], total: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([api.listCategories(), api.listMeetings()])
      .then(([c, m]) => { setCategories(c); setMeetings(m) })
  }, [])

  const load = () => {
    setLoading(true)
    api.listFatwa({ ...filters, page, per_page: PER_PAGE })
      .then(setResult)
      .finally(() => setLoading(false))
  }
  useEffect(load, [filters, page])

  const remove = async (row) => {
    if (!window.confirm(`Padam fatwa "${row.title_bm}"?`)) return
    await api.deleteFatwa(row.fatwa_id)
    load()
  }

  const categoryName = (id) => {
    const cat = categories.find((c) => c.category_id === id)
    if (!cat) return '-'
    const parent = categories.find((c) => c.category_id === cat.parent_category_id)
    return parent ? `${parent.category_name_bm} › ${cat.category_name_bm}` : cat.category_name_bm
  }

  return (
    <>
      <div className="ahead">
        <h2>Pengurusan Fatwa</h2>
        <div className="r">
          <button className="btn ghost sm">Eksport CSV</button>
          <button className="btn sm" onClick={() => navigate('/admin/fatwa/new')}>
            + Tambah Fatwa Baharu
          </button>
        </div>
      </div>

      <form
        className="filters"
        onSubmit={(e) => { e.preventDefault(); setPage(1); setFilters((f) => ({ ...f, search: searchInput })) }}
      >
        <input
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Cari tajuk atau nombor keputusan..."
        />
        <select className="sel" value={filters.category_id}
                onChange={(e) => { setPage(1); setFilters((f) => ({ ...f, category_id: e.target.value })) }}>
          <option value="">Semua kategori</option>
          {categories.map((c) => (
            <option key={c.category_id} value={c.category_id}>{c.category_name_bm}</option>
          ))}
        </select>
        <select className="sel" value={filters.meeting_id}
                onChange={(e) => { setPage(1); setFilters((f) => ({ ...f, meeting_id: e.target.value })) }}>
          <option value="">Semua mesyuarat</option>
          {meetings.map((m) => (
            <option key={m.meeting_id} value={m.meeting_id}>{m.meeting_number}</option>
          ))}
        </select>
        <select className="sel" value={filters.status}
                onChange={(e) => { setPage(1); setFilters((f) => ({ ...f, status: e.target.value })) }}>
          <option value="">Semua status</option>
          <option value="draft">Draf</option>
          <option value="published">Diterbitkan</option>
          <option value="archived">Arkib</option>
        </select>
        <button className="btn ghost sm" type="submit">Tapis</button>
      </form>

      <div className="tbl">
        <table>
          <thead>
            <tr>
              <th style={{ width: 52 }}>ID</th>
              <th>Tajuk Fatwa (BM)</th>
              <th style={{ width: 110 }}>No. Keputusan</th>
              <th style={{ width: 150 }}>Kategori</th>
              <th style={{ width: 70 }}>Tahun</th>
              <th style={{ width: 105 }}>Status</th>
              <th style={{ width: 110 }}>Kemas Kini</th>
              <th style={{ width: 120 }}>Tindakan</th>
            </tr>
          </thead>
          <tbody>
            {loading && <tr><td colSpan={8} className="loading">Memuatkan...</td></tr>}
            {!loading && result.data.length === 0 && (
              <tr><td colSpan={8} className="loading">Tiada rekod ditemui.</td></tr>
            )}
            {!loading && result.data.map((row) => (
              <tr key={row.fatwa_id}>
                <td className="id">{row.fatwa_id}</td>
                <td>{row.title_bm}</td>
                <td>{row.decision_no}</td>
                <td>{categoryName(row.category_id)}</td>
                <td>{row.decision_year}</td>
                <td><StatusPill status={row.status} /></td>
                <td>{formatDate((row.update_at || '').slice(0, 10))}</td>
                <td>
                  <Link className="act" to={`/admin/fatwa/${row.fatwa_id}/edit`}>Sunting</Link>
                  <span className="act d" onClick={() => remove(row)}>Padam</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination page={page} total={result.total} perPage={PER_PAGE} onChange={setPage} align="right" />

      <div className="note">
        Memaparkan {result.data.length} daripada {result.total} rekod fatwa.
        Rekod berstatus Draf dan Arkib tidak dipaparkan di portal awam.
      </div>
    </>
  )
}
