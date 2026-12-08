import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import * as api from '../api/client.js'
import { slugify, formatFileSize } from '../utils/format.js'

/**
 * IF-08 — add / edit fatwa. Each tab corresponds to one table related to
 * FATWA: Tag → FATWA_TAG, Ahli Jawatankuasa → FATWA_SCHOLAR,
 * Rujukan → FATWA_REFERENCE, Dokumen → DOCUMENT,
 * Fatwa Berkaitan → RELATED_FATWA, SEO → SEO_METADATA (1:1).
 */
const TABS = ['Maklumat Utama', 'Kandungan', 'Tag', 'Ahli Jawatankuasa', 'Rujukan', 'Dokumen', 'Fatwa Berkaitan', 'SEO']

const EMPTY = {
  fatwa_id: null, category_id: '', meeting_id: '', editor_id: '',
  title_bm: '', title_eng: '', slug_bm: '', slug_eng: '',
  decision_no: '', decision_year: new Date().getFullYear(),
  content_bm: '', content_eng: '', summary_bm: '', summary_eng: '',
  created_date: new Date().toISOString().slice(0, 10), published_date: '',
  language_code: 'bm', status: 'draft', view_count: 0,
  created_at: '', update_at: '',
  tag_ids: [], scholars: [], reference_ids: [], documents: [], related: [],
  seo: {
    meta_title_bm: '', meta_title_eng: '', meta_description_bm: '', meta_description_eng: '',
    canonical_url: '', robots_index: 1, robots_follow: 1,
    og_title: '', og_description: '', og_image_url: '', schema_type: 'Article', schema_json: ''
  }
}

export default function FatwaFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [tab, setTab] = useState(TABS[0])
  const [form, setForm] = useState(EMPTY)
  const [lists, setLists] = useState({ categories: [], meetings: [], editors: [], tags: [], scholars: [], references: [], fatwas: [] })
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(Boolean(id))

  useEffect(() => {
    Promise.all([
      api.listCategories(), api.listMeetings(), api.listEditors(),
      api.listTags(), api.listScholars(), api.listReferences(),
      api.listFatwa({ per_page: 100 })
    ]).then(([categories, meetings, editors, tags, scholars, references, fatwaRes]) =>
      setLists({ categories, meetings, editors, tags, scholars, references, fatwas: fatwaRes.data })
    )
  }, [])

  useEffect(() => {
    if (!id) return
    api.getFatwa(id)
      .then((row) => row && setForm({ ...EMPTY, ...row, seo: row.seo || EMPTY.seo }))
      .finally(() => setLoading(false))
  }, [id])

  const set = (patch) => setForm((f) => ({ ...f, ...patch }))
  const setSeo = (patch) => setForm((f) => ({ ...f, seo: { ...f.seo, ...patch } }))

  /* Fields defined as Null = No in the schema are mandatory here. */
  const validate = () => {
    const e = {}
    if (!form.category_id) e.category_id = 'Wajib dipilih'
    if (!form.meeting_id) e.meeting_id = 'Wajib dipilih'
    if (!form.editor_id) e.editor_id = 'Wajib dipilih'
    if (!form.title_bm.trim()) e.title_bm = 'Wajib diisi'
    if (!form.slug_bm.trim()) e.slug_bm = 'Wajib diisi'
    if (!form.decision_no.trim()) e.decision_no = 'Wajib diisi'
    if (!form.decision_year) e.decision_year = 'Wajib diisi'
    if (!form.content_bm.trim()) e.content_bm = 'Wajib diisi'
    if (!form.created_date) e.created_date = 'Wajib diisi'
    if (form.status === 'published' && !form.published_date) e.published_date = 'Wajib diisi bagi fatwa yang diterbitkan'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = async (status) => {
    if (!validate()) { setTab(TABS[0]); return }
    setSaving(true)
    try {
      await api.saveFatwa({ ...form, status })
      navigate('/admin/fatwa')
    } finally {
      setSaving(false)
    }
  }

  const toggleTag = (tagId) =>
    set({ tag_ids: form.tag_ids.includes(tagId) ? form.tag_ids.filter((t) => t !== tagId) : [...form.tag_ids, tagId] })

  const addScholar = () => set({ scholars: [...form.scholars, { scholar_id: '', role_in_fatwa: 'Ahli' }] })
  const updateScholar = (i, patch) =>
    set({ scholars: form.scholars.map((s, idx) => (idx === i ? { ...s, ...patch } : s)) })
  const removeScholar = (i) => set({ scholars: form.scholars.filter((_, idx) => idx !== i) })

  const addRelated = () =>
    set({ related: [...form.related, { related_id: Date.now(), related_fatwa_id: '', relationship_type: 'Topik serupa', relevance_score: '', relation_source: 'Manual' }] })
  const updateRelated = (i, patch) =>
    set({ related: form.related.map((r, idx) => (idx === i ? { ...r, ...patch } : r)) })
  const removeRelated = (i) => set({ related: form.related.filter((_, idx) => idx !== i) })

  const onUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const doc = await api.uploadDocument(form.fatwa_id, file)
    set({ documents: [...form.documents, doc] })
    e.target.value = ''
  }

  if (loading) return <div className="loading">Memuatkan rekod...</div>

  return (
    <>
      <div className="ahead">
        <h2>{id ? `Sunting Fatwa — ${form.decision_no || form.fatwa_id}` : 'Tambah Fatwa Baharu'}</h2>
        <div className="r">
          <button className="btn ghost sm" onClick={() => navigate(-1)}>Pratonton</button>
          <button className="btn sm" disabled={saving} onClick={() => submit(form.status)}>
            {saving ? 'Menyimpan...' : 'Simpan'}
          </button>
        </div>
      </div>

      <div className="callout">
        Medan bertanda <b>*</b> adalah wajib diisi. Maklumat tambahan seperti tag, ahli jawatankuasa,
        rujukan dan dokumen diisi melalui tab di bawah.
      </div>

      <div className="tabs">
        {TABS.map((name) => (
          <span key={name} className={tab === name ? 'on' : ''} onClick={() => setTab(name)}>{name}</span>
        ))}
      </div>

      <div className="fbox">
        {tab === 'Maklumat Utama' && (
          <>
            <div className="grid2">
              <Field label="Kategori" required error={errors.category_id} hint="Senarai dari jadual Kategori">
                <select className="in" value={form.category_id} onChange={(e) => set({ category_id: Number(e.target.value) })}>
                  <option value="">— Pilih —</option>
                  {lists.categories.filter((c) => c.is_active).map((c) => (
                    <option key={c.category_id} value={c.category_id}>{c.category_name_bm}</option>
                  ))}
                </select>
              </Field>
              <Field label="Mesyuarat" required error={errors.meeting_id} hint="Senarai dari jadual Mesyuarat">
                <select className="in" value={form.meeting_id} onChange={(e) => set({ meeting_id: Number(e.target.value) })}>
                  <option value="">— Pilih —</option>
                  {lists.meetings.map((m) => (
                    <option key={m.meeting_id} value={m.meeting_id}>{m.meeting_name}</option>
                  ))}
                </select>
              </Field>
              <Field label="Editor / Unit Penerbit" required error={errors.editor_id} hint="Senarai dari jadual Editor">
                <select className="in" value={form.editor_id} onChange={(e) => set({ editor_id: Number(e.target.value) })}>
                  <option value="">— Pilih —</option>
                  {lists.editors.filter((ed) => ed.is_active).map((ed) => (
                    <option key={ed.editor_id} value={ed.editor_id}>{ed.editor_name}</option>
                  ))}
                </select>
              </Field>
            </div>

            <div className="grid2">
              <Field label="Tajuk (Bahasa Melayu)" required error={errors.title_bm}>
                <input className="in" value={form.title_bm}
                       onChange={(e) => set({ title_bm: e.target.value, slug_bm: slugify(e.target.value) })} />
              </Field>
              <Field label="Tajuk (English)">
                <input className="in" value={form.title_eng}
                       onChange={(e) => set({ title_eng: e.target.value, slug_eng: slugify(e.target.value) })} />
              </Field>
            </div>

            <div className="grid2">
              <Field label="Pautan ringkas / slug (BM)" required error={errors.slug_bm}
                     hint="Dijana automatik daripada tajuk · mesti unik">
                <input className="in" value={form.slug_bm} onChange={(e) => set({ slug_bm: e.target.value })} />
              </Field>
              <Field label="Pautan ringkas / slug (English)" hint="Mesti unik">
                <input className="in" value={form.slug_eng} onChange={(e) => set({ slug_eng: e.target.value })} />
              </Field>
            </div>

            <div className="grid2">
              <Field label="No. Keputusan" required error={errors.decision_no}>
                <input className="in" value={form.decision_no} onChange={(e) => set({ decision_no: e.target.value })} />
              </Field>
              <Field label="Tahun Keputusan" required error={errors.decision_year}>
                <select className="in" value={form.decision_year} onChange={(e) => set({ decision_year: Number(e.target.value) })}>
                  {Array.from({ length: 12 }, (_, i) => new Date().getFullYear() - i).map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </Field>
              <Field label="Bahasa Utama" required>
                <select className="in" value={form.language_code} onChange={(e) => set({ language_code: e.target.value })}>
                  <option value="bm">Bahasa Melayu (bm)</option>
                  <option value="en">English (en)</option>
                </select>
              </Field>
              <Field label="Status Penerbitan" required hint="Draf / Diterbitkan / Arkib">
                <select className="in" value={form.status} onChange={(e) => set({ status: e.target.value })}>
                  <option value="draft">Draf</option>
                  <option value="published">Diterbitkan</option>
                  <option value="archived">Arkib</option>
                </select>
              </Field>
            </div>

            <div className="grid2">
              <Field label="Tarikh Disediakan" required error={errors.created_date}>
                <input className="in" type="date" value={form.created_date} onChange={(e) => set({ created_date: e.target.value })} />
              </Field>
              <Field label="Tarikh Diterbitkan" error={errors.published_date}>
                <input className="in" type="date" value={form.published_date || ''} onChange={(e) => set({ published_date: e.target.value })} />
              </Field>
              <Field label="Dicipta Pada">
                <div className="in ro">{form.created_at || 'automatik'}</div>
              </Field>
              <Field label="Kemas Kini Terakhir">
                <div className="in ro">{form.update_at || 'automatik'}</div>
              </Field>
            </div>
          </>
        )}

        {tab === 'Kandungan' && (
          <>
            <div className="grid2">
              <Field label="Ringkasan (Bahasa Melayu)">
                <textarea className="in ta" value={form.summary_bm} onChange={(e) => set({ summary_bm: e.target.value })} />
              </Field>
              <Field label="Ringkasan (English)">
                <textarea className="in ta" placeholder="Belum diterjemahkan"
                          value={form.summary_eng} onChange={(e) => set({ summary_eng: e.target.value })} />
              </Field>
            </div>
            <Field label="Kandungan Penuh (Bahasa Melayu)" required error={errors.content_bm}>
              <RichText value={form.content_bm} onChange={(v) => set({ content_bm: v })} />
            </Field>
            <Field label="Kandungan Penuh (English)">
              <RichText value={form.content_eng} onChange={(v) => set({ content_eng: v })} />
            </Field>
          </>
        )}

        {tab === 'Tag' && (
          <Field label="Tag Fatwa — setiap tag menghasilkan satu baris dalam FATWA_TAG">
            <div style={{ marginBottom: 10 }}>
              {form.tag_ids.map((tid) => {
                const tag = lists.tags.find((t) => t.tag_id === tid)
                return tag ? (
                  <span className="chip" key={tid}>
                    {tag.tag_name_bm} <b onClick={() => toggleTag(tid)}>×</b>
                  </span>
                ) : null
              })}
              {form.tag_ids.length === 0 && <span className="hint">Tiada tag dipilih.</span>}
            </div>
            {lists.tags.map((tag) => (
              <span className="chk link" key={tag.tag_id} onClick={() => toggleTag(tag.tag_id)}>
                <i className={form.tag_ids.includes(tag.tag_id) ? 'on' : ''} />{tag.tag_name_bm}
              </span>
            ))}
          </Field>
        )}

        {tab === 'Ahli Jawatankuasa' && (
          <Field label="Ahli Jawatankuasa — setiap baris ialah satu rekod FATWA_SCHOLAR">
            {form.scholars.map((row, i) => (
              <div className="rowline" key={i}>
                <select className="in" style={{ flex: 1 }} value={row.scholar_id}
                        onChange={(e) => updateScholar(i, { scholar_id: Number(e.target.value) })}>
                  <option value="">— Pilih ahli —</option>
                  {lists.scholars.map((s) => (
                    <option key={s.scholar_id} value={s.scholar_id}>{s.full_name}</option>
                  ))}
                </select>
                <select className="in" style={{ width: 160 }} value={row.role_in_fatwa}
                        onChange={(e) => updateScholar(i, { role_in_fatwa: e.target.value })}>
                  <option>Pengerusi</option><option>Ahli</option>
                  <option>Pakar Rujuk</option><option>Setiausaha</option>
                </select>
                <span className="act d" onClick={() => removeScholar(i)}>Buang</span>
              </div>
            ))}
            <button className="btn ghost sm" onClick={addScholar}>+ Tambah ahli</button>
          </Field>
        )}

        {tab === 'Rujukan' && (
          <Field label="Dalil dan rujukan — setiap pilihan ialah satu rekod FATWA_REFERENCE">
            {lists.references.map((r) => (
              <span className="chk link" key={r.reference_id}
                    onClick={() => set({
                      reference_ids: form.reference_ids.includes(r.reference_id)
                        ? form.reference_ids.filter((id) => id !== r.reference_id)
                        : [...form.reference_ids, r.reference_id]
                    })}>
                <i className={form.reference_ids.includes(r.reference_id) ? 'on' : ''} />
                <span className="reft">{r.reference_type}</span> {r.reference_title}
              </span>
            ))}
          </Field>
        )}

        {tab === 'Dokumen' && (
          <Field label="Dokumen rasmi — dimuat naik ke jadual DOCUMENT">
            {form.documents.map((doc) => (
              <div className="file" key={doc.document_id}>
                <div className="fic">{doc.document_type}</div>
                <div>
                  <b>{doc.document_title}</b>
                  <div style={{ color: '#7C8A83', fontSize: 12.5 }}>
                    {doc.file_name} · {formatFileSize(doc.file_size)}
                  </div>
                </div>
                <span className="act d" style={{ marginLeft: 'auto' }}
                      onClick={() => set({ documents: form.documents.filter((d) => d.document_id !== doc.document_id) })}>
                  Buang
                </span>
              </div>
            ))}
            <input type="file" accept=".pdf,.doc,.docx" onChange={onUpload} />
            <div className="hint">file_name, mime_type dan file_size direkod secara automatik semasa muat naik.</div>
          </Field>
        )}

        {tab === 'Fatwa Berkaitan' && (
          <Field label="Fatwa berkaitan — setiap baris ialah satu rekod RELATED_FATWA">
            {form.related.map((row, i) => (
              <div className="rowline" key={row.related_id}>
                <select className="in" style={{ flex: 1 }} value={row.related_fatwa_id}
                        onChange={(e) => updateRelated(i, { related_fatwa_id: Number(e.target.value) })}>
                  <option value="">— Pilih fatwa —</option>
                  {lists.fatwas.filter((f) => f.fatwa_id !== form.fatwa_id).map((f) => (
                    <option key={f.fatwa_id} value={f.fatwa_id}>{f.title_bm}</option>
                  ))}
                </select>
                <select className="in" style={{ width: 180 }} value={row.relationship_type}
                        onChange={(e) => updateRelated(i, { relationship_type: e.target.value })}>
                  <option>Topik serupa</option><option>Menggantikan</option><option>Penjelasan lanjut</option>
                </select>
                <span className="act d" onClick={() => removeRelated(i)}>Buang</span>
              </div>
            ))}
            <button className="btn ghost sm" onClick={addRelated}>+ Tambah fatwa berkaitan</button>
          </Field>
        )}

        {tab === 'SEO' && (
          <>
            <div className="callout">Satu rekod SEO_METADATA bagi setiap fatwa (hubungan 1:1).</div>
            <div className="grid2">
              <Field label="Meta title (BM)">
                <input className="in" value={form.seo.meta_title_bm} onChange={(e) => setSeo({ meta_title_bm: e.target.value })} />
              </Field>
              <Field label="Meta title (English)">
                <input className="in" value={form.seo.meta_title_eng} onChange={(e) => setSeo({ meta_title_eng: e.target.value })} />
              </Field>
            </div>
            <div className="grid2">
              <Field label="Meta description (BM)">
                <textarea className="in ta" value={form.seo.meta_description_bm} onChange={(e) => setSeo({ meta_description_bm: e.target.value })} />
              </Field>
              <Field label="Meta description (English)">
                <textarea className="in ta" value={form.seo.meta_description_eng} onChange={(e) => setSeo({ meta_description_eng: e.target.value })} />
              </Field>
            </div>
            <Field label="Canonical URL">
              <input className="in" value={form.seo.canonical_url} onChange={(e) => setSeo({ canonical_url: e.target.value })} />
            </Field>
            <div className="f">
              <span className="chk link" onClick={() => setSeo({ robots_index: form.seo.robots_index ? 0 : 1 })}>
                <i className={form.seo.robots_index ? 'on' : ''} />Benarkan enjin carian mengindeks halaman
              </span>
              <span className="chk link" onClick={() => setSeo({ robots_follow: form.seo.robots_follow ? 0 : 1 })}>
                <i className={form.seo.robots_follow ? 'on' : ''} />Benarkan enjin carian mengikut pautan
              </span>
            </div>
            <div className="grid2">
              <Field label="Open Graph title"><input className="in" value={form.seo.og_title} onChange={(e) => setSeo({ og_title: e.target.value })} /></Field>
              <Field label="Open Graph image URL"><input className="in" value={form.seo.og_image_url} onChange={(e) => setSeo({ og_image_url: e.target.value })} /></Field>
              <Field label="Schema type"><input className="in" value={form.seo.schema_type} onChange={(e) => setSeo({ schema_type: e.target.value })} /></Field>
            </div>
          </>
        )}
      </div>

      <div className="foot">
        <button className="btn ghost sm" onClick={() => navigate('/admin/fatwa')}>Batal</button>
        <div className="right">
          <button className="btn ghost sm" disabled={saving} onClick={() => submit('draft')}>Simpan sebagai Draf</button>
          <button className="btn sm" disabled={saving} onClick={() => submit('published')}>Simpan &amp; Terbitkan</button>
        </div>
      </div>
    </>
  )
}

function Field({ label, required, hint, error, children }) {
  return (
    <div className="f">
      <label>{label} {required && <i>*</i>}</label>
      {children}
      {error ? <div className="hint" style={{ color: '#B4483F' }}>{error}</div>
             : hint ? <div className="hint">{hint}</div> : null}
    </div>
  )
}

/** Placeholder editor for the LONGTEXT columns. Swap the textarea for
 *  TinyMCE / CKEditor / Quill when the final editor is chosen. */
function RichText({ value, onChange }) {
  return (
    <div className="editor">
      <div className="etool">
        <b>B</b><i>I</i><span>• Senarai</span><span>Pautan</span><span>Petikan</span><span>Ayat Al-Quran</span>
      </div>
      <textarea
        className="ebody"
        style={{ width: '100%', border: 0, outline: 0, resize: 'vertical' }}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}
