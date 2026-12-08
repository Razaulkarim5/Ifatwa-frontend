export default function Pagination({ page, total, perPage, onChange, align = 'center' }) {
  const pages = Math.max(1, Math.ceil(total / perPage))
  if (pages <= 1) return null

  const numbers = []
  for (let i = 1; i <= pages; i++) {
    if (i === 1 || i === pages || Math.abs(i - page) <= 1) numbers.push(i)
    else if (numbers[numbers.length - 1] !== '…') numbers.push('…')
  }

  return (
    <div className="pager" style={{ justifyContent: align === 'right' ? 'flex-end' : 'center' }}>
      <span onClick={() => page > 1 && onChange(page - 1)}>‹</span>
      {numbers.map((n, i) =>
        n === '…' ? (
          <span key={`e${i}`}>…</span>
        ) : (
          <span key={n} className={n === page ? 'on' : ''} onClick={() => onChange(n)}>{n}</span>
        )
      )}
      <span onClick={() => page < pages && onChange(page + 1)}>›</span>
    </div>
  )
}
