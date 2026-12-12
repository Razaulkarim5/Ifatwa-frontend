import { useEffect, useMemo, useState } from 'react'
import * as api from '../api/client.js'
import * as mock from '../data/mockData.js'
import CategoryTree from '../components/CategoryTree.jsx'
import { slugify } from '../utils/format.js'
import { useLanguage } from '../context/LanguageContext.jsx'

const EMPTY = {
  category_id: null, parent_category_id: '', category_name_bm: '', category_name_eng: '',
  slug_bm: '', slug_eng: '', description_bm: '', description_eng: '', is_active: 1
}

/** IF-09 — category management. CATEGORY is self-referencing through
 *  parent_category_id, so the screen pairs a tree with an edit form. */
export default function CategoryPage() {
  const { t, pick } = useLanguage()
  const [categories, setCategories] = useState([])
  const [selected, setSelected] = useState(EMPTY)
  const [saving, setSaving] = useState(false)
  const [errors, setErrors] = useState({})

  useEffect(() => { api.listCategories().then(setCategories) }, [])

  const counts = useMemo(() => {
    const out = {}
    categories.forEach((c) => { out[c.category_id] = mock.countByCategory(c.category_id) })
    return out
  }, [categories])

  /** A category may not be its own parent, nor a child of its own subtree. */
  const parentOptions = useMemo(() => {
    if (!selected.category_id) return categories
    const blocked = new Set([selected.category_id])
    let added = true
    while (added) {
      added = false
      categories.forEach((c) => {
        if (blocked.has(c.parent_category_id) && !blocked.has(c.category_id)) {
          blocked.add(c.category_id); added = true
        }
      })
    }
    return categories.filter((c) => !blocked.has(c.category_id))
  }, [categories, selected.category_id])

  const save = async () => {
    const e = {}
    if (!selected.category_name_bm.trim()) e.category_name_bm = 'Wajib diisi'
    if (!selected.slug_bm.trim()) e.slug_bm = 'Wajib diisi'
    const duplicate = categories.some(
      (c) => c.slug_bm === selected.slug_bm && c.category_id !== selected.category_id
    )
    if (duplicate) e.slug_bm = 'Slug ini telah digunakan'
    setErrors(e)
    if (Object.keys(e).length) return

    setSaving(true)
    try {
      const saved = await api.saveCategory({
        ...selected,
        parent_category_id: selected.parent_category_id || null
      })
      setCategories((list) =>
        selected.category_id
          ? list.map((c) => (c.category_id === saved.category_id ? saved : c))
          : [...list, { ...saved, category_id: Math.max(...list.map((c) => c.category_id)) + 1 }]
      )
      setSelected(EMPTY)
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <div className="ahead">
        <h2>{t('Pengurusan Kategori')}</h2>
        <div className="r">
          <button className="btn sm" onClick={() => { setSelected(EMPTY); setErrors({}) }}>
            + {t('Tambah Kategori')}
          </button>
        </div>
      </div>

      <div className="admin-split" style={{ display: 'flex', gap: 18, alignItems: 'flex-start' }}>
        <div className="card" style={{ width: 360, flex: 'none' }}>
          <h3>{t('Struktur Kategori')}</h3>
          <div className="bd">
            <CategoryTree
              categories={categories}
              counts={counts}
              showInactive
              selectedId={selected.category_id}
              onSelect={(c) => { setSelected({ ...c, parent_category_id: c.parent_category_id || '' }); setErrors({}) }}
            />
            <div className="note">
              {t('Hierarki dibina daripada medan Kategori Induk. Kategori tanpa induk dipaparkan di peringkat utama.')}
            </div>
          </div>
        </div>

        <div className="card" style={{ flex: 1 }}>
          <h3>
            {selected.category_id
              ? `${t('Sunting Kategori')} — ${pick(selected, 'category_name')}`
              : t('Tambah Kategori Baharu')}
          </h3>
          <div className="bd">
            <div className="f">
              <label>{t('Kategori Induk')}</label>
              <select className="in" value={selected.parent_category_id || ''}
                      onChange={(e) => setSelected({ ...selected, parent_category_id: e.target.value ? Number(e.target.value) : '' })}>
                <option value="">{t('— Tiada (kategori utama) —')}</option>
                {parentOptions.map((c) => (
                  <option key={c.category_id} value={c.category_id}>{pick(c, 'category_name')}</option>
                ))}
              </select>
              <div className="hint">
                {t('Kosongkan untuk menjadikannya kategori utama. Kategori sendiri dan sub-kategorinya tidak boleh dipilih.')}
              </div>
            </div>

            <div className="grid2">
              <div className="f">
                <label>{t('Nama Kategori (BM)')} <i>*</i></label>
                <input className="in" value={selected.category_name_bm}
                       onChange={(e) => setSelected({ ...selected, category_name_bm: e.target.value, slug_bm: slugify(e.target.value) })} />
                {errors.category_name_bm && <div className="hint" style={{ color: '#B4483F' }}>{t(errors.category_name_bm)}</div>}
              </div>
              <div className="f">
                <label>{t('Nama Kategori (English)')}</label>
                <input className="in" value={selected.category_name_eng || ''}
                       onChange={(e) => setSelected({ ...selected, category_name_eng: e.target.value, slug_eng: slugify(e.target.value) })} />
              </div>
            </div>

            <div className="grid2">
              <div className="f">
                <label>{t('Slug (BM)')} <i>*</i></label>
                <input className="in" value={selected.slug_bm}
                       onChange={(e) => setSelected({ ...selected, slug_bm: e.target.value })} />
                {errors.slug_bm && <div className="hint" style={{ color: '#B4483F' }}>{t(errors.slug_bm)}</div>}
              </div>
              <div className="f">
                <label>{t('Slug (English)')}</label>
                <input className="in" value={selected.slug_eng || ''}
                       onChange={(e) => setSelected({ ...selected, slug_eng: e.target.value })} />
              </div>
            </div>

            <div className="grid2">
              <div className="f">
                <label>{t('Keterangan (BM)')}</label>
                <textarea className="in ta" value={selected.description_bm || ''}
                          onChange={(e) => setSelected({ ...selected, description_bm: e.target.value })} />
              </div>
              <div className="f">
                <label>{t('Keterangan (English)')}</label>
                <textarea className="in ta" placeholder={t('Belum diterjemahkan')} value={selected.description_eng || ''}
                          onChange={(e) => setSelected({ ...selected, description_eng: e.target.value })} />
              </div>
            </div>

            <div className="f">
              <label>{t('Status')}</label>
              <span className="chk link" onClick={() => setSelected({ ...selected, is_active: selected.is_active ? 0 : 1 })}>
                <i className={selected.is_active ? 'on' : ''} />{t('Aktif dan dipaparkan di portal awam')}
              </span>
              <div className="hint">
                {t('Kategori yang telah digunakan oleh fatwa tidak dipadam; nyahaktifkan sahaja untuk menjaga integriti rujukan.')}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 9 }}>
              <button className="btn sm" disabled={saving} onClick={save}>{saving ? t('Menyimpan...') : t('Simpan')}</button>
              <button className="btn ghost sm" onClick={() => setSelected(EMPTY)}>{t('Batal')}</button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
