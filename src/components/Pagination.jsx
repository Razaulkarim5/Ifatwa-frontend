import { useLanguage } from '../context/LanguageContext.jsx'

export default function Pagination({ page, total, perPage, onChange, align = 'center' }) {
  const { t } = useLanguage()
  const pages = Math.max(1, Math.ceil(total / perPage))
  if (pages <= 1) return null

  const numbers = []
  for (let i = 1; i <= pages; i++) {
    if (i === 1 || i === pages || Math.abs(i - page) <= 1) numbers.push(i)
    else if (numbers[numbers.length - 1] !== '…') numbers.push('…')
  }

  return (
    <div className="pager" style={{ justifyContent: align === 'right' ? 'flex-end' : 'center' }}>
      <button type="button" aria-label={t('Halaman sebelumnya')} disabled={page <= 1} onClick={() => onChange(page - 1)}>‹</button>
      {numbers.map((n, i) =>
        n === '…' ? (
          <span key={`e${i}`}>…</span>
        ) : (
          <button type="button" key={n} className={n === page ? 'on' : ''} aria-current={n === page ? 'page' : undefined} onClick={() => onChange(n)}>{n}</button>
        )
      )}
      <button type="button" aria-label={t('Halaman seterusnya')} disabled={page >= pages} onClick={() => onChange(page + 1)}>›</button>
    </div>
  )
}
