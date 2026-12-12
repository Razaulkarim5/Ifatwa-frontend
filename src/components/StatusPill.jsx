import { STATUS_LABEL, STATUS_CLASS } from '../utils/format.js'
import { useLanguage } from '../context/LanguageContext.jsx'

/** Renders FATWA.status — ENUM('draft','published','archived'). */
export default function StatusPill({ status }) {
  const { t } = useLanguage()
  return <span className={STATUS_CLASS[status] || 'pill'}>{t(STATUS_LABEL[status] || status)}</span>
}
