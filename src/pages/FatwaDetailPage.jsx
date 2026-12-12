import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import * as api from '../api/client.js'
import * as mock from '../data/mockData.js'
import { useLanguage } from '../context/LanguageContext.jsx'
import StatusPill from '../components/StatusPill.jsx'
import { formatDate, formatFileSize } from '../utils/format.js'

/**
 * IF-03 — public fatwa detail. Reads FATWA with CATEGORY and MEETING,
 * FATWA_SCHOLAR → SCHOLAR, FATWA_REFERENCE → REFERENCE, DOCUMENT,
 * RELATED_FATWA and SEO_METADATA (written into the document head only).
 */
export default function FatwaDetailPage() {
  const { slug } = useParams()
  const { pick, t, lang } = useLanguage()
  const [fatwa, setFatwa] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    api.getFatwaBySlug(slug).then(setFatwa).finally(() => setLoading(false))
  }, [slug])

  /* SEO_METADATA has no visible element: it only controls the page head. */
  useEffect(() => {
    if (!fatwa) return
    const seo = fatwa.seo
    document.title = (seo && (
      lang === 'eng' ? seo.meta_title_eng
        : lang === 'ar' ? seo.meta_title_ar || seo.meta_title_bm
          : seo.meta_title_bm
    ))
      || `${pick(fatwa, 'title')} | iFATWAPERLIS`
    const setMeta = (name, content) => {
      if (!content) return
      let el = document.querySelector(`meta[name="${name}"]`)
      if (!el) { el = document.createElement('meta'); el.name = name; document.head.appendChild(el) }
      el.content = content
    }
    if (seo) {
      setMeta('description', lang === 'eng' ? seo.meta_description_eng
        : lang === 'ar' ? seo.meta_description_ar || seo.meta_description_bm
          : seo.meta_description_bm)
      setMeta('robots', `${seo.robots_index ? 'index' : 'noindex'},${seo.robots_follow ? 'follow' : 'nofollow'}`)
    }
  }, [fatwa, lang, pick])

  if (loading) return <div className="page"><div className="loading">{t('Memuatkan...', 'Loading...')}</div></div>
  if (!fatwa) return <div className="page"><div className="empty">{t('Fatwa tidak ditemui.', 'Fatwa not found.')}</div></div>

  const category = mock.findCategory(fatwa.category_id)
  const meeting = mock.findMeeting(fatwa.meeting_id)

  return (
    <div className="page">
      <div className="crumb">
        <Link to="/fatwa">{t('Senarai Fatwa', 'Fatwa List')}</Link> ›{' '}
        {category ? pick(category, 'category_name') : '-'} › <b>{pick(fatwa, 'title')}</b>
      </div>

      <div className="cols">
        <main className="main">
          <header className="dhead">
            <h1>{pick(fatwa, 'title')}</h1>
            <div className="facts">
              <div className="fact"><b>{t('No. Keputusan', 'Decision No.')}</b>{fatwa.decision_no}</div>
              <div className="fact"><b>{t('Tahun Keputusan', 'Decision Year')}</b>{fatwa.decision_year}</div>
              <div className="fact"><b>{t('Kategori', 'Category', 'الفئة')}</b>{category ? pick(category, 'category_name') : '-'}</div>
              <div className="fact"><b>{t('Status', 'Status')}</b><StatusPill status={fatwa.status} /></div>
              <div className="fact"><b>{t('Mesyuarat', 'Meeting', 'الاجتماع')}</b>{meeting ? pick(meeting, 'meeting_name') : '-'}</div>
              <div className="fact">
                <b>{t('Tarikh Mesyuarat', 'Meeting Date')}</b>
                {meeting ? `${formatDate(meeting.start_date)}${meeting.end_date ? ' – ' + formatDate(meeting.end_date) : ''}` : '-'}
              </div>
              <div className="fact"><b>{t('Tarikh Hijrah', 'Hijri Date')}</b>{meeting ? pick(meeting, 'hijri_date_text') : '-'}</div>
              <div className="fact"><b>{t('Paparan', 'Views')}</b>{fatwa.view_count.toLocaleString()}</div>
            </div>
          </header>

          <Section title={t('Ringkasan Keputusan', 'Decision Summary')}>
            <p>{pick(fatwa, 'summary')}</p>
          </Section>

          <Section title={t('Kandungan Penuh Fatwa', 'Full Ruling')}>
            {(pick(fatwa, 'content') || '').split('\n\n').map((para, i) => <p key={i}>{para}</p>)}
          </Section>

          {fatwa.scholars.length > 0 && (
            <Section title={t('Ahli Jawatankuasa Terlibat', 'Committee Members')} tight>
              {fatwa.scholars.map((row) => {
                const s = mock.findScholar(row.scholar_id)
                if (!s) return null
                const initials = s.full_name.split(' ').filter((w) => /^[A-Z]/.test(w)).slice(0, 2)
                  .map((w) => w[0]).join('')
                return (
                  <div className="person" key={row.scholar_id}>
                    <div className="av">{initials}</div>
                    <div>
                      <b>{s.full_name}</b>
                      <div style={{ color: '#7C8A83', fontSize: 12.5 }}>
                        {pick(s, 'position')} · {pick(s, 'institution')}
                      </div>
                    </div>
                    <span className="role">{t(row.role_in_fatwa)}</span>
                  </div>
                )
              })}
            </Section>
          )}

          {fatwa.reference_ids.length > 0 && (
            <Section title={t('Dalil dan Rujukan', 'Evidences and References')} tight>
              {fatwa.reference_ids.map((id) => {
                const r = mock.findReference(id)
                if (!r) return null
                return (
                  <div className="ref" key={id}>
                    <span className="reft">{pick(r, 'reference_type')}</span>
                    <b>{pick(r, 'reference_title')}</b> — {pick(r, 'reference_detail')}{' '}
                    {r.source_url && (
                      <a href={r.source_url} target="_blank" rel="noreferrer" style={{ color: '#0E5C46' }}>
                        {t('Lihat sumber', 'View source')}
                      </a>
                    )}
                  </div>
                )
              })}
            </Section>
          )}

          {fatwa.documents.length > 0 && (
            <Section title={t('Dokumen Rasmi', 'Official Documents')}>
              {fatwa.documents.map((doc) => (
                <div className="file" key={doc.document_id}>
                  <div className="fic">{pick(doc, 'document_type')}</div>
                  <div>
                    <b>{pick(doc, 'document_title')}</b>
                    <div style={{ color: '#7C8A83', fontSize: 12.5 }}>
                      {pick(doc, 'document_type')} · {formatFileSize(doc.file_size)}
                    </div>
                  </div>
                  <a className="btn ghost sm" style={{ marginInlineStart: 'auto' }} href={doc.file_url} download>
                    {t('Muat turun', 'Download')}
                  </a>
                </div>
              ))}
            </Section>
          )}
        </main>

        <aside className="side">
          <div className="card" style={{ marginBottom: 14 }}>
            <h3>{t('Tindakan', 'Actions')}</h3>
            <div className="bd">
              <button className="btn" style={{ display: 'block', width: '100%', marginBottom: 8 }}>
                {t('Muat turun PDF', 'Download PDF')}
              </button>
              <button className="btn ghost" style={{ display: 'block', width: '100%', marginBottom: 8 }}
                      onClick={() => window.print()}>
                {t('Cetak fatwa', 'Print fatwa')}
              </button>
              <button className="btn ghost" style={{ display: 'block', width: '100%' }}
                      onClick={() => navigator.clipboard?.writeText(window.location.href)}>
                {t('Kongsi pautan', 'Copy link')}
              </button>
            </div>
          </div>

          {fatwa.tag_ids.length > 0 && (
            <div className="card" style={{ marginBottom: 14 }}>
              <h3>{t('Tag', 'Tags')}</h3>
              <div className="bd">
                {fatwa.tag_ids.map((id) => {
                  const tag = mock.findTag(id)
                  return tag ? <span className="tag" key={id}>{pick(tag, 'tag_name')}</span> : null
                })}
              </div>
            </div>
          )}

          {fatwa.related.length > 0 && (
            <div className="card">
              <h3>{t('Fatwa Berkaitan', 'Related Fatwa')}</h3>
              <div className="bd" style={{ paddingTop: 4 }}>
                {fatwa.related.map((rel) => {
                  const target = mock.findFatwa(rel.related_fatwa_id)
                  if (!target) return null
                  return (
                    <div className="rel" key={rel.related_id}>
                      <Link to={`/fatwa/${pick(target, 'slug')}`}>{pick(target, 'title')}</Link>
                      <span>{t(rel.relationship_type)}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}

function Section({ title, children, tight = false }) {
  return (
    <section className="sec">
      <h3><em /> {title}</h3>
      <div className="bd" style={tight ? { paddingTop: 4 } : undefined}>{children}</div>
    </section>
  )
}
