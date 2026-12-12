import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function LanguageToggle() {
  const { lang, setLang, t } = useLanguage()
  const [open, setOpen] = useState(false)
  const pickerRef = useRef(null)
  const triggerRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined

    const handlePointerDown = (event) => {
      if (!pickerRef.current?.contains(event.target)) setOpen(false)
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  const languages = [
    { code: 'bm', label: 'Bahasa Melayu', description: 'Malay' },
    { code: 'eng', label: 'English', description: 'English' },
    { code: 'ar', label: 'العربية', description: 'Arabic' }
  ]
  const selectedLanguage = languages.find((language) => language.code === lang)

  return (
    <div className="lang-picker" ref={pickerRef}>
      <button
        ref={triggerRef}
        type="button"
        className="lang-trigger"
        aria-label={`${t('Pilih bahasa', 'Choose language')}: ${selectedLanguage.label}`}
        aria-expanded={open}
        aria-controls="language-options"
        onClick={() => setOpen((isOpen) => !isOpen)}
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18M5.6 6.5h12.8M5.6 17.5h12.8" />
        </svg>
        <span className="lang-current">{lang === 'eng' ? 'ENG' : lang.toUpperCase()}</span>
        <svg className="lang-chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="m4 6 4 4 4-4" />
        </svg>
      </button>

      {open && (
        <div className="lang-menu" id="language-options" role="group" aria-label={t('Pilih bahasa', 'Select language')}>
          {languages.map((language) => (
            <button
              key={language.code}
              type="button"
              className="lang-option"
              aria-pressed={lang === language.code}
              onClick={() => {
                setLang(language.code)
                setOpen(false)
              }}
            >
              <span className="lang-code">{language.code === 'eng' ? 'ENG' : language.code.toUpperCase()}</span>
              <span className="lang-labels">
                <span className="lang-name">{language.label}</span>
                <span className="lang-description">{language.description}</span>
              </span>
              {lang === language.code && (
                <svg className="lang-check" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="m3 8 3.2 3.2L13 4.5" />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
