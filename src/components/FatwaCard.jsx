import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext.jsx'
import { formatDate } from '../utils/format.js'

/** One FATWA row in the public listing, with its CATEGORY name and its
 *  tags resolved through the FATWA_TAG junction table. */
export default function FatwaCard({ fatwa, category, tags }) {
  const { pick, t, lang } = useLanguage()

  return (
    <article className="res">
      <h4>
        <Link to={`/fatwa/${lang === 'eng' && fatwa.slug_eng ? fatwa.slug_eng : fatwa.slug_bm}`}>
          {pick(fatwa, 'title')}
        </Link>
      </h4>
      {fatwa.title_eng && <div className="eng">{lang === 'eng' ? fatwa.title_bm : fatwa.title_eng}</div>}

      <div className="line">
        {t('No. Keputusan', 'Decision No.')} <b>{fatwa.decision_no}</b> &nbsp;·&nbsp;
        {t('Tahun', 'Year')} <b>{fatwa.decision_year}</b> &nbsp;·&nbsp;
        {t('Kategori', 'Category')} <b>{category ? pick(category, 'category_name') : '-'}</b>
        {fatwa.published_date && (
          <> &nbsp;·&nbsp; {t('Diterbitkan', 'Published')} <b>{formatDate(fatwa.published_date)}</b></>
        )}
      </div>

      <p>{pick(fatwa, 'summary')}</p>

      {tags.map((tag) => (
        <span className="tag" key={tag.tag_id}>{pick(tag, 'tag_name')}</span>
      ))}
    </article>
  )
}
