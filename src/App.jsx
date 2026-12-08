import { Routes, Route, Navigate } from 'react-router-dom'

import PublicLayout from './components/PublicLayout.jsx'
import AdminLayout from './components/AdminLayout.jsx'

import FatwaListPage from './pages/FatwaListPage.jsx'
import FatwaDetailPage from './pages/FatwaDetailPage.jsx'
import AdminFatwaListPage from './pages/AdminFatwaListPage.jsx'
import FatwaFormPage from './pages/FatwaFormPage.jsx'
import CategoryPage from './pages/CategoryPage.jsx'
import MeetingPage from './pages/MeetingPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import PlaceholderPage from './pages/PlaceholderPage.jsx'

export default function App() {
  return (
    <Routes>
      {/* ---------- public portal ---------- */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Navigate to="/fatwa" replace />} />
        <Route path="/fatwa" element={<FatwaListPage />} />
        <Route path="/fatwa/:slug" element={<FatwaDetailPage />} />
      </Route>

      {/* ---------- admin module ---------- */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="fatwa" element={<AdminFatwaListPage />} />
        <Route path="fatwa/new" element={<FatwaFormPage />} />
        <Route path="fatwa/:id/edit" element={<FatwaFormPage />} />
        <Route path="category" element={<CategoryPage />} />
        <Route path="meeting" element={<MeetingPage />} />

        {/* Screens listed in Section 6.3 but not yet built (IF-10, IF-12) */}
        <Route path="tag" element={<PlaceholderPage title="Pengurusan Tag" table="TAG" />} />
        <Route path="scholar" element={<PlaceholderPage title="Pengurusan Ahli Jawatankuasa" table="SCHOLAR" />} />
        <Route path="reference" element={<PlaceholderPage title="Pengurusan Sumber Rujukan" table="REFERENCE" />} />
        <Route path="document" element={<PlaceholderPage title="Pengurusan Dokumen" table="DOCUMENT" />} />
        <Route path="seo" element={<PlaceholderPage title="Metadata SEO" table="SEO_METADATA" />} />
        <Route path="editor" element={<PlaceholderPage title="Pengguna / Editor" table="EDITOR" />} />

        {/* Unknown /admin/* paths stay inside the admin shell instead of
            falling through to the public site. */}
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Route>

      <Route path="*" element={<Navigate to="/fatwa" replace />} />
    </Routes>
  )
}