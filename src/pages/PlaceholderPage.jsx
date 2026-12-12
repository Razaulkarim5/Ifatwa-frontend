import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext.jsx'

/**
 * Used for admin screens listed in Section 6.3 (Screen Inventory) that have
 * not been built yet — Tag, Scholar, Reference, Document, SEO and Editor
 * management. Shows the table it will manage instead of leaving the route
 * unhandled, so the admin menu never dead-ends onto the public site.
 */
export default function PlaceholderPage({ title, table, description }) {
  const { t } = useLanguage()
  const defaultDescription = `Skrin pengurusan bagi jadual ${table} akan ditambah pada fasa pembangunan seterusnya, mengikut Seksyen 6.3 (Inventori Skrin) dalam Laporan Reka Bentuk Pangkalan Data.`

  return (
    <>
      <div className="ahead"><h2>{t(title)}</h2></div>
      <div className="empty">
        <div style={{ fontFamily: "'Bitstream Charter', serif", fontSize: 17, color: '#0B3B2E', marginBottom: 8 }}>
          {t('Skrin ini belum dibina')}
        </div>
        <p style={{ maxWidth: 480, margin: '0 auto 14px' }}>
          {description ? t(description) : t(defaultDescription,
            `The management screen for the ${table} table will be added in a later development phase, as described in Section 6.3 (Screen Inventory) of the Database Design Report.`,
            `ستُضاف شاشة إدارة جدول ${table} في مرحلة تطوير لاحقة، وفقًا للقسم 6.3 (جرد الشاشات) من تقرير تصميم قاعدة البيانات.`)}
        </p>
        <Link className="btn ghost sm" to="/admin/fatwa">{t('Kembali ke Pengurusan Fatwa')}</Link>
      </div>
    </>
  )
}