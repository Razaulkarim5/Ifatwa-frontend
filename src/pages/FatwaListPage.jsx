import { useEffect, useMemo, useState } from 'react'
import * as api from '../api/client.js'
import * as mock from '../data/mockData.js'
import { useLanguage } from '../context/LanguageContext.jsx'
import CategoryTree from '../components/CategoryTree.jsx'
import FatwaCard from '../components/FatwaCard.jsx'
import Pagination from '../components/Pagination.jsx'

const PER_PAGE = 5

/** IF-02 — public fatwa listing and search. Reads FATWA, CATEGORY, TAG and
 *  FATWA_TAG; only records with status = 'published' are shown. */
export default function FatwaListPage() {
  const { t, pick } = useLanguage()

  const [searchInput, setSearchInput] = useState('')
  const [filters, setFilters] = useState({ search: '', category_id: '', tag_ids: [], decision_year: '' })
  const [page, setPage] = useState(1)

  const [categories, setCategories] = useState([])
  const [tags, setTags] = useState([])
  const [result, setResult] = useState({ data: [], total: 0 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([api.listCategories(), api.listTags()])
      .then(([c, tg]) => { setCategories(c); setTags(tg) })
      .catch((e) => setError(e.message))
  }, [])

  useEffect(() => {
    setLoading(true)
    api.listFatwa({ ...filters, page, per_page: PER_PAGE, publicOnly: true })
      .then(setResult)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [filters, page])

  const counts = useMemo(() => {
    const out = {}
    categories.forEach((c) => { out[c.category_id] = mock.countByCategory(c.category_id) })
    return out
  }, [categories])

  const years = useMemo(
    () => [...new Set(mock.fatwas.map((f) => f.decision_year))].sort((a, b) => b - a),
    []
  )

  const update = (patch) => { setFilters((f) => ({ ...f, ...patch })); setPage(1) }

  const toggleTag = (tagId) =>
    update({
      tag_ids: filters.tag_ids.includes(tagId)
        ? filters.tag_ids.filter((id) => id !== tagId)
        : [...filters.tag_ids, tagId]
    })

  return (
    <div className="page">
      <div className="crumb">
        {t('Utama', 'Home')} › <b>{t('Senarai Fatwa', 'Fatwa List')}</b>
      </div>

      <form
        className="searchbar"
        onSubmit={(e) => { e.preventDefault(); update({ search: searchInput }) }}
      >
        <input
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder={t('Cari tajuk, kandungan atau nombor keputusan fatwa...',
                         'Search title, content or decision number...')}
        />
        <button className="btn" type="submit">{t('Cari Fatwa', 'Search')}</button>
      </form>

      {error && <div className="err">{error}</div>}

      <div className="cols">
        <aside className="side">
          <div className="card" style={{ marginBottom: 14 }}>
            <h3>{t('Kategori Fatwa', 'Fatwa Categories')}</h3>
            <div className="bd">
              <CategoryTree
                categories={categories}
                counts={counts}
                selectedId={Number(filters.category_id) || null}
                onSelect={(c) =>
                  update({ category_id: filters.category_id === c.category_id ? '' : c.category_id })}
              />
            </div>
          </div>

          <div className="card" style={{ marginBottom: 14 }}>
            <h3>{t('Tag Popular', 'Popular Tags')}</h3>
            <div className="bd">
              {tags.slice(0, 6).map((tag) => (
                <span className="chk link" key={tag.tag_id} onClick={() => toggleTag(tag.tag_id)}>
                  <i className={filters.tag_ids.includes(tag.tag_id) ? 'on' : ''} />
                  {pick(tag, 'tag_name')}
                </span>
              ))}
            </div>
          </div>

          <div className="card">
            <h3>{t('Tahun Keputusan', 'Decision Year')}</h3>
            <div className="bd">
              <select
                className="sel"
                value={filters.decision_year}
                onChange={(e) => update({ decision_year: e.target.value })}
              >
                <option value="">{t('Semua tahun', 'All years')}</option>
                {years.map((y) => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>
          </div>
        </aside>

        <main className="main">
          <div className="rhead">
            <h2>{t('Senarai Fatwa', 'Fatwa List')}</h2>
            <div className="meta">
              {t(`Memaparkan ${result.data.length} daripada ${result.total} rekod`,
                 `Showing ${result.data.length} of ${result.total} records`)}
            </div>
          </div>

          {loading && <div className="loading">{t('Memuatkan...', 'Loading...')}</div>}

          {!loading && result.data.length === 0 && (
            <div className="empty">
              {t('Tiada fatwa ditemui bagi tapisan ini.', 'No fatwa found for these filters.')}
            </div>
          )}

          {!loading && result.data.map((f) => (
            <FatwaCard
              key={f.fatwa_id}
              fatwa={f}
              category={categories.find((c) => c.category_id === f.category_id)}
              tags={tags.filter((tg) => f.tag_ids.includes(tg.tag_id))}
            />
          ))}

          <Pagination page={page} total={result.total} perPage={PER_PAGE} onChange={setPage} />
        </main>
      </div>
    </div>
  )
}
