import { createContext, useContext, useState } from 'react'

/**
 * Every table in the database stores bilingual content in paired columns
 * (title_bm / title_eng, summary_bm / summary_eng, ...).
 * This context holds the language currently selected by the user and exposes
 * pick(), which returns the _eng value when English is selected and falls back
 * to the _bm value when the English column is NULL (all _eng columns are
 * nullable in the schema).
 */
const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('bm') // 'bm' | 'eng'

  const pick = (record, field) => {
    if (!record) return ''
    const eng = record[`${field}_eng`]
    const bm = record[`${field}_bm`]
    return lang === 'eng' ? (eng && String(eng).trim() ? eng : bm) : bm
  }

  const t = (bm, eng) => (lang === 'eng' ? eng : bm)

  return (
    <LanguageContext.Provider value={{ lang, setLang, pick, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => useContext(LanguageContext)
