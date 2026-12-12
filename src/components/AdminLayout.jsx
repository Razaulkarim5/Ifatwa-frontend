import { Outlet, NavLink } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext.jsx'
import LanguageToggle from './LanguageToggle.jsx'

/** The menu is grouped by table so that every entity in the database has a
 *  maintenance screen. Items without a route yet are shown as placeholders. */
const MENU = [
  { group: 'Kandungan' },
  { label: 'Papan Pemuka', to: '/admin' },
  { label: 'Fatwa', to: '/admin/fatwa' },
  { label: 'Kategori', to: '/admin/category' },
  { label: 'Tag', to: '/admin/tag' },
  { group: 'Rujukan' },
  { label: 'Mesyuarat', to: '/admin/meeting' },
  { label: 'Ahli Jawatankuasa', to: '/admin/scholar' },
  { label: 'Sumber Rujukan', to: '/admin/reference' },
  { label: 'Dokumen', to: '/admin/document' },
  { group: 'Sistem' },
  { label: 'Metadata SEO', to: '/admin/seo' },
  { label: 'Pengguna / Editor', to: '/admin/editor' }
]

export default function AdminLayout() {
  const { t } = useLanguage()
  // In production this comes from the logged-in EDITOR record.
  const currentEditor = { editor_name: 'Nurul Aina binti Rahim', department: 'Bahagian Penerbitan Fatwa' }

  return (
    <div className="app">
      <div className="frame">
        <div className="abar">
          <div className="crest" style={{ width: 30, height: 30, fontSize: 13 }}>&#9770;</div>
          <div className="t">iFATWAPERLIS — {t('Modul Pentadbir')}</div>
          <div className="who">
            {t(currentEditor.department)} · {currentEditor.editor_name} &nbsp;|&nbsp; {t('Log Keluar')}
          </div>
          <LanguageToggle />
        </div>

        <div className="abody">
          <div className="amenu">
            {MENU.map((item, i) =>
              item.group ? (
                <div className="g" key={`g${i}`}>{t(item.group)}</div>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/admin'}
                  className={({ isActive }) => (isActive ? 'on' : '')}
                >
                  {t(item.label)}
                </NavLink>
              )
            )}
          </div>

          <div className="awrap">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  )
}
