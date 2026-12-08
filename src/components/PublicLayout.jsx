import { Outlet, NavLink, Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function PublicLayout() {
  const { lang, setLang, t } = useLanguage()
  const today = new Date().toLocaleDateString(lang === 'eng' ? 'en-GB' : 'ms-MY', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  })

  const menu = [
    { to: '/fatwa', bm: 'Senarai Fatwa', eng: 'Fatwa List' },
    { to: '/fatwa?view=category', bm: 'Kategori', eng: 'Categories' },
    { to: '/fatwa?view=meeting', bm: 'Mesyuarat', eng: 'Meetings' },
    { to: '/admin/fatwa', bm: 'Log Masuk Pentadbir', eng: 'Admin Login' }
  ]

  return (
    <div className="app">
      <div className="frame">
        <div className="topbar">
          <span>{t('Portal Rasmi Jabatan Mufti Negeri Perlis', 'Official Portal of the Perlis Mufti Department')}</span>
          <span>{today}</span>
        </div>

        <div className="masthead">
          <div className="crest">&#9770;</div>
          <div>
            <div className="mast-t">iFATWAPERLIS</div>
            <div className="mast-s">
              {t('Sistem Pengurusan dan Penerbitan Fatwa Negeri Perlis',
                 'Perlis Fatwa Management and Publication System')}
            </div>
          </div>
          {/* Switches every _bm / _eng column pair across the portal */}
          <div className="lang" role="group" aria-label="Language">
            <span className={lang === 'bm' ? 'on' : ''} onClick={() => setLang('bm')}>BM</span>
            <span className={lang === 'eng' ? 'on' : ''} onClick={() => setLang('eng')}>ENG</span>
          </div>
        </div>

        <nav className="nav">
          {menu.map((m) => (
            <NavLink key={m.to} to={m.to} className={({ isActive }) => (isActive ? 'on' : '')}>
              {t(m.bm, m.eng)}
            </NavLink>
          ))}
        </nav>

        <Outlet />

        <div className="pfoot">
          <span>{t('Jabatan Mufti Negeri Perlis', 'Perlis Mufti Department')} &copy; {new Date().getFullYear()}</span>
          <Link to="/admin/fatwa">{t('Modul Pentadbir', 'Admin Module')}</Link>
        </div>
      </div>
    </div>
  )
}
