# iFATWAPERLIS — Front-End (React)

Front-end implementation of the interface design in Section 6 of the
iFATWAPERLIS Database Design Report. Built with React 18 + Vite + React Router.
It runs on sample data out of the box, so it can be demonstrated before the
backend exists.

## Running it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
```

## Routes

| Route | Screen | Tables used |
|---|---|---|
| `/fatwa` | IF-02 Public fatwa listing and search | FATWA, CATEGORY, TAG, FATWA_TAG |
| `/fatwa/:slug` | IF-03 Public fatwa detail | FATWA, CATEGORY, MEETING, SCHOLAR, FATWA_SCHOLAR, REFERENCE, FATWA_REFERENCE, DOCUMENT, RELATED_FATWA, SEO_METADATA |
| `/admin/fatwa` | IF-07 Admin fatwa management | FATWA, CATEGORY, MEETING, EDITOR |
| `/admin/fatwa/new`, `/admin/fatwa/:id/edit` | IF-08 Add / edit fatwa (8 tabs) | FATWA + all related tables |
| `/admin/category` | IF-09 Category management | CATEGORY (self-referencing) |
| `/admin/meeting` | IF-11 Meeting management | MEETING |

## Project structure

```
src/
  api/client.js            one function per table; switches between mock and real API
  components/              PublicLayout, AdminLayout, CategoryTree, FatwaCard,
                           Pagination, StatusPill
  context/LanguageContext  BM / ENG / AR switch + bilingual and Arabic fallback logic
  data/mockData.js         sample rows, one array per table
  pages/                   the six screens
  utils/format.js          date, file size, slug, status label helpers
  styles.css               full stylesheet (green / gold portal theme)
```

## Connecting the backend

Create `.env` with `VITE_API_URL=http://localhost:8000/api`. The client then
calls these endpoints instead of the sample data:

```
GET    /fatwa?search=&category_id=&meeting_id=&status=&page=&per_page=
GET    /fatwa/:id
GET    /fatwa/slug/:slug
POST   /fatwa                 PUT /fatwa/:id        DELETE /fatwa/:id
GET    /category              POST /category        PUT /category/:id
GET    /tag  /meeting  /scholar  /reference  /editor
POST   /meeting               PUT /meeting/:id
POST   /document              (multipart: file, fatwa_id)
```

The list endpoint returns `{ data: [...], total, page, per_page }`. A fatwa
record carries its FATWA columns plus `tag_ids`, `scholars`
(`[{ scholar_id, role_in_fatwa }]`), `reference_ids`, `documents`, `related`
and `seo`, matching the junction and child tables in the schema.

## Notes for the rest of the build

- The public portal and admin module support Bahasa Melayu, English, and Arabic. Bundled sample records include translations for all three languages; real API records should provide `_eng` and `_ar` fields for translated content. Missing translations fall back to the base or Bahasa Melayu value. Arabic uses right-to-left layout. Layouts adapt for narrow mobile screens, with wide admin tables kept scrollable.
- The rich text editor in the fatwa form is a plain textarea placeholder —
  replace `RichText` in `pages/FatwaFormPage.jsx` with TinyMCE, CKEditor or
  Quill for `content_bm` / `content_eng` (LONGTEXT).
- Authentication is not implemented. `/admin/*` needs a route guard once the
  EDITOR login endpoint exists.
- Screens still to build: admin login, dashboard, tag / scholar / reference /
  document / SEO management, and the printable PDF output.
