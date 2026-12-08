import { Link } from 'react-router-dom'

/**
 * Used for admin screens listed in Section 6.3 (Screen Inventory) that have
 * not been built yet — Tag, Scholar, Reference, Document, SEO and Editor
 * management. Shows the table it will manage instead of leaving the route
 * unhandled, so the admin menu never dead-ends onto the public site.
 */
export default function PlaceholderPage({ title, table, description }) {
  return (
    <>
      <div className="ahead"><h2>{title}</h2></div>
      <div className="empty">
        <div style={{ fontFamily: "'Bitstream Charter', serif", fontSize: 17, color: '#0B3B2E', marginBottom: 8 }}>
          Skrin ini belum dibina
        </div>
        <p style={{ maxWidth: 480, margin: '0 auto 14px' }}>
          {description || `Skrin pengurusan bagi jadual ${table} akan ditambah pada fasa pembangunan seterusnya, mengikut Seksyen 6.3 (Inventori Skrin) dalam Laporan Reka Bentuk Pangkalan Data.`}
        </p>
        <Link className="btn ghost sm" to="/admin/fatwa">Kembali ke Pengurusan Fatwa</Link>
      </div>
    </>
  )
}