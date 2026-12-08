import { useEffect, useState } from 'react'
import * as api from '../api/client.js'
import * as mock from '../data/mockData.js'
import { formatDate } from '../utils/format.js'

const EMPTY = {
  meeting_id: null, meeting_name: '', meeting_number: '', meeting_year: new Date().getFullYear(),
  start_date: '', end_date: '', hijri_date_text: '', approval_date: '', approval_meeting_no: ''
}

/** IF-11 — meeting management. One MEETING produces many FATWA rows (1:M),
 *  so meetings are recorded once here and selected from a dropdown in IF-08. */
export default function MeetingPage() {
  const [meetings, setMeetings] = useState([])
  const [selected, setSelected] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)

  useEffect(() => { api.listMeetings().then(setMeetings) }, [])

  const fatwaCount = (meetingId) => mock.fatwas.filter((f) => f.meeting_id === meetingId).length

  const save = async () => {
    const e = {}
    if (!selected.meeting_name.trim()) e.meeting_name = 'Wajib diisi'
    if (!selected.meeting_number.trim()) e.meeting_number = 'Wajib diisi'
    if (!selected.meeting_year) e.meeting_year = 'Wajib diisi'
    if (!selected.start_date) e.start_date = 'Wajib diisi'
    if (selected.end_date && selected.end_date < selected.start_date)
      e.end_date = 'Tarikh tamat tidak boleh lebih awal daripada tarikh mula'
    setErrors(e)
    if (Object.keys(e).length) return

    setSaving(true)
    try {
      const saved = await api.saveMeeting(selected)
      setMeetings((list) =>
        selected.meeting_id
          ? list.map((m) => (m.meeting_id === saved.meeting_id ? saved : m))
          : [{ ...saved, meeting_id: Math.max(...list.map((m) => m.meeting_id)) + 1 }, ...list]
      )
      setSelected(EMPTY)
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <div className="ahead">
        <h2>Pengurusan Mesyuarat Jawatankuasa Fatwa</h2>
        <div className="r">
          <button className="btn sm" onClick={() => { setSelected(EMPTY); setErrors({}) }}>+ Tambah Mesyuarat</button>
        </div>
      </div>

      <div className="tbl" style={{ marginBottom: 18 }}>
        <table>
          <thead>
            <tr>
              <th style={{ width: 52 }}>ID</th>
              <th>Nama Mesyuarat</th>
              <th style={{ width: 90 }}>Bil.</th>
              <th style={{ width: 70 }}>Tahun</th>
              <th style={{ width: 190 }}>Tarikh Bersidang</th>
              <th style={{ width: 170 }}>Tarikh Hijrah</th>
              <th style={{ width: 70 }}>Fatwa</th>
              <th style={{ width: 90 }}>Tindakan</th>
            </tr>
          </thead>
          <tbody>
            {meetings.map((m) => (
              <tr key={m.meeting_id}>
                <td className="id">{m.meeting_id}</td>
                <td>{m.meeting_name}</td>
                <td>{m.meeting_number}</td>
                <td>{m.meeting_year}</td>
                <td>{formatDate(m.start_date)}{m.end_date ? ` – ${formatDate(m.end_date)}` : ''}</td>
                <td>{m.hijri_date_text || '-'}</td>
                <td>{fatwaCount(m.meeting_id)}</td>
                <td>
                  <span className="act" onClick={() => { setSelected({ ...m, end_date: m.end_date || '', approval_date: m.approval_date || '' }); setErrors({}) }}>
                    Sunting
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h3>{selected.meeting_id ? `Sunting Mesyuarat — ${selected.meeting_number}` : 'Tambah Mesyuarat Baharu'}</h3>
        <div className="bd">
          <div className="grid2">
            <div className="f">
              <label>Nama Mesyuarat <i>*</i></label>
              <input className="in" value={selected.meeting_name}
                     onChange={(e) => setSelected({ ...selected, meeting_name: e.target.value })} />
              {errors.meeting_name && <div className="hint" style={{ color: '#B4483F' }}>{errors.meeting_name}</div>}
            </div>
            <div className="f" style={{ maxWidth: 160 }}>
              <label>Bil. Mesyuarat <i>*</i></label>
              <input className="in" value={selected.meeting_number}
                     onChange={(e) => setSelected({ ...selected, meeting_number: e.target.value })} />
              {errors.meeting_number && <div className="hint" style={{ color: '#B4483F' }}>{errors.meeting_number}</div>}
            </div>
            <div className="f" style={{ maxWidth: 140 }}>
              <label>Tahun <i>*</i></label>
              <select className="in" value={selected.meeting_year}
                      onChange={(e) => setSelected({ ...selected, meeting_year: Number(e.target.value) })}>
                {Array.from({ length: 12 }, (_, i) => new Date().getFullYear() - i).map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid2">
            <div className="f">
              <label>Tarikh Mula <i>*</i></label>
              <input className="in" type="date" value={selected.start_date}
                     onChange={(e) => setSelected({ ...selected, start_date: e.target.value })} />
              {errors.start_date && <div className="hint" style={{ color: '#B4483F' }}>{errors.start_date}</div>}
            </div>
            <div className="f">
              <label>Tarikh Tamat</label>
              <input className="in" type="date" value={selected.end_date || ''}
                     onChange={(e) => setSelected({ ...selected, end_date: e.target.value })} />
              {errors.end_date && <div className="hint" style={{ color: '#B4483F' }}>{errors.end_date}</div>}
            </div>
            <div className="f">
              <label>Tarikh Hijrah</label>
              <input className="in" value={selected.hijri_date_text || ''}
                     onChange={(e) => setSelected({ ...selected, hijri_date_text: e.target.value })} />
              <div className="hint">Teks bebas, contoh: 8–9 Syaaban 1445H</div>
            </div>
          </div>

          <div className="grid2">
            <div className="f">
              <label>Tarikh Kelulusan</label>
              <input className="in" type="date" value={selected.approval_date || ''}
                     onChange={(e) => setSelected({ ...selected, approval_date: e.target.value })} />
            </div>
            <div className="f">
              <label>No. Mesyuarat Kelulusan</label>
              <input className="in" value={selected.approval_meeting_no || ''}
                     onChange={(e) => setSelected({ ...selected, approval_meeting_no: e.target.value })} />
            </div>
            <div className="f" />
          </div>

          <div style={{ display: 'flex', gap: 9 }}>
            <button className="btn sm" disabled={saving} onClick={save}>{saving ? 'Menyimpan...' : 'Simpan'}</button>
            <button className="btn ghost sm" onClick={() => setSelected(EMPTY)}>Batal</button>
          </div>

          <div className="note">
            Satu mesyuarat boleh menghasilkan banyak fatwa. Mesyuarat yang telah dirujuk oleh rekod fatwa tidak boleh dipadam.
          </div>
        </div>
      </div>
    </>
  )
}
