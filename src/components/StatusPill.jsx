import { STATUS_LABEL, STATUS_CLASS } from '../utils/format.js'

/** Renders FATWA.status — ENUM('draft','published','archived'). */
export default function StatusPill({ status }) {
  return <span className={STATUS_CLASS[status] || 'pill'}>{STATUS_LABEL[status] || status}</span>
}
