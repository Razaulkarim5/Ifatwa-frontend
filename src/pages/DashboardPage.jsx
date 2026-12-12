import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import * as api from '../api/client.js'
import * as mock from '../data/mockData.js'
import StatusPill from '../components/StatusPill.jsx'
import { formatDate } from '../utils/format.js'
import { useLanguage } from '../context/LanguageContext.jsx'

/** Admin dashboard — a quick summary drawn from FATWA, MEETING and DOCUMENT,
 *  plus shortcuts into the maintenance screens. */
export default function DashboardPage() {
  const { t, pick } = useLanguage()
  const [fatwas, setFatwas] = useState([])
  const [meetings, setMeetings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([api.listFatwa({ per_page: 100 }), api.listMeetings()])
      .then(([f, m]) => { setFatwas(f.data); setMeetings(m) })
      .finally(() => setLoading(false))
  }, [])

  const count = (status) => fatwas.filter((f) => f.status === status).length
  const totalViews = fatwas.reduce((sum, f) => sum + (f.view_count || 0), 0)
  const totalDocs = mock.fatwas.reduce((sum, f) => sum + (f.documents?.length || 0), 0)
  const recent = [...fatwas].sort((a, b) => b.fatwa_id - a.fatwa_id).slice(0, 5)
  const latestMeeting = meetings[0]

  if (loading) return <div className="loading">{t('Memuatkan papan pemuka...')}</div>

  return (
    <>
      <div className="ahead"><h2>{t('Papan Pemuka')}</h2></div>

      <div style={{ display: 'flex', gap: 14, marginBottom: 18, flexWrap: 'wrap' }}>
        <StatCard label={t('Jumlah Fatwa')} value={fatwas.length} />
        <StatCard label={t('Diterbitkan')} value={count('published')} tone="ok" />
        <StatCard label={t('Draf')} value={count('draft')} tone="draft" />
        <StatCard label={t('Arkib')} value={count('archived')} tone="arch" />
        <StatCard label={t('Jumlah Paparan')} value={totalViews.toLocaleString()} />
        <StatCard label={t('Dokumen Dimuat Naik')} value={totalDocs} />
      </div>

      <div className="dashboard-columns" style={{ display: 'flex', gap: 18, alignItems: 'flex-start' }}>
        <div className="card" style={{ flex: 1.4 }}>
          <h3>{t('Fatwa Terkini Dikemas Kini')}</h3>
          <div className="bd" style={{ padding: 0 }}>
            <table>
              <thead>
                <tr><th>{t('Tajuk')}</th><th style={{ width: 100 }}>{t('Status')}</th><th style={{ width: 110 }}>{t('Kemas Kini')}</th></tr>
              </thead>
              <tbody>
                {recent.map((f) => (
                  <tr key={f.fatwa_id}>
                    <td><Link className="act" to={`/admin/fatwa/${f.fatwa_id}/edit`}>{pick(f, 'title')}</Link></td>
                    <td><StatusPill status={f.status} /></td>
                    <td>{formatDate((f.update_at || '').slice(0, 10))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card" style={{ flex: 1 }}>
          <h3>{t('Mesyuarat Terkini')}</h3>
          <div className="bd">
            {latestMeeting ? (
              <>
                <b>{pick(latestMeeting, 'meeting_name')}</b>
                <div style={{ color: '#7C8A83', fontSize: 12.5, margin: '6px 0 10px' }}>
                  {formatDate(latestMeeting.start_date)}
                  {latestMeeting.end_date ? ` – ${formatDate(latestMeeting.end_date)}` : ''}
                  {' · '}{pick(latestMeeting, 'hijri_date_text')}
                </div>
                <Link className="btn ghost sm" to="/admin/meeting">{t('Lihat semua mesyuarat')}</Link>
              </>
            ) : <span className="hint">{t('Tiada rekod mesyuarat.')}</span>}

            <div style={{ borderTop: '1px solid #EDE9DC', margin: '16px 0 12px' }} />
            <b style={{ fontSize: 13.5 }}>{t('Pautan Pantas')}</b>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
              <Link className="btn sm" to="/admin/fatwa/new" style={{ textAlign: 'center' }}>+ {t('Tambah Fatwa')}</Link>
              <Link className="btn ghost sm" to="/admin/category" style={{ textAlign: 'center' }}>{t('Urus Kategori')}</Link>
              <Link className="btn ghost sm" to="/admin/meeting" style={{ textAlign: 'center' }}>{t('Urus Mesyuarat')}</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

function StatCard({ label, value, tone }) {
  const bg = { ok: '#E6F0EA', draft: '#FBF1DC', arch: '#EFEFEF' }[tone] || '#fff'
  return (
    <div className="card" style={{ flex: '1 1 150px', minWidth: 150, background: bg }}>
      <div className="bd">
        <div style={{ fontSize: 11.5, color: '#6C7B74', fontWeight: 600, marginBottom: 4 }}>{label}</div>
        <div style={{ fontFamily: "'Bitstream Charter', serif", fontSize: 26, color: '#0B3B2E' }}>{value}</div>
      </div>
    </div>
  )
}