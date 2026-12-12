import { useLanguage } from '../context/LanguageContext.jsx'

/**
 * Builds the parent / sub-category hierarchy from CATEGORY.parent_category_id.
 * A NULL parent means the category sits at the top level.
 */
export default function CategoryTree({ categories, counts = {}, selectedId, onSelect, showInactive = false }) {
  const { pick, t } = useLanguage()
  const visible = showInactive ? categories : categories.filter((c) => c.is_active)
  const roots = visible.filter((c) => !c.parent_category_id)

  const Row = ({ cat, level }) => (
    <span
      className={level === 0 ? 'l1 link' : 'l2 link'}
      style={{
        color: cat.is_active ? undefined : '#9AA69F',
        textDecoration: selectedId === cat.category_id ? 'underline' : 'none'
      }}
      onClick={() => onSelect && onSelect(cat)}
    >
      {pick(cat, 'category_name')}{' '}
      <span className="n">
        {cat.is_active ? `(${counts[cat.category_id] ?? 0})` : `— ${t('tidak aktif')}`}
      </span>
    </span>
  )

  return (
    <div className="tree">
      {roots.map((root) => (
        <span key={root.category_id}>
          <Row cat={root} level={0} />
          {visible
            .filter((c) => c.parent_category_id === root.category_id)
            .map((child) => <Row key={child.category_id} cat={child} level={1} />)}
        </span>
      ))}
    </div>
  )
}
