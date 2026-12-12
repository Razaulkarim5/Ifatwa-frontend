import { Outlet, NavLink, Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext.jsx'
import LanguageToggle from './LanguageToggle.jsx'

export default function PublicLayout() {
  const { t } = useLanguage()

  const menu = [
    { to: '/fatwa', bm: 'Senarai Fatwa', eng: 'Fatwa List' },
    { to: '/fatwa?view=category', bm: 'Kategori', eng: 'Categories' },
    { to: '/fatwa?view=meeting', bm: 'Mesyuarat', eng: 'Meetings' },
    { to: '/admin/fatwa', bm: 'Log Masuk Pentadbir', eng: 'Admin Login' }
  ]

  return (
    <div className="app">
      <div className="frame">
        <div className="masthead">
          <div className="crest">&#9770;</div>
          <div>
            <div className="mast-t">iFATWAPERLIS</div>
            <div className="mast-s" dir="auto">
              {t('Sistem Pengurusan dan Penerbitan Fatwa Negeri Perlis',
                 'Perlis Fatwa Management and Publication System')}
            </div>
          </div>
          <LanguageToggle />
        </div>

        <nav className="nav">
          {menu.map((m) => (
            <NavLink key={m.to} to={m.to} dir="auto" className={({ isActive }) => (isActive ? 'on' : '')}>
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
