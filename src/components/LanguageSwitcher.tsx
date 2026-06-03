import { useTranslation } from 'react-i18next'
import { setLanguage, type Language } from '../i18n'

const LANGS: { code: Language; flag: string }[] = [
  { code: 'he', flag: '🇮🇱' },
  { code: 'en', flag: '🇺🇸' },
  { code: 'ar', flag: '🇵🇸' },
]

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation()
  const current = i18n.language as Language

  return (
    <div className="flex gap-1">
      {LANGS.map(({ code }) => (
        <button
          key={code}
          onClick={() => setLanguage(code)}
          className={`
            px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all min-h-[36px]
            ${current === code
              ? 'bg-white text-navy shadow-sm'
              : 'text-white/70 hover:text-white hover:bg-white/10'
            }
          `}
          aria-label={code}
        >
          {t(`lang.${code}`)}
        </button>
      ))}
    </div>
  )
}
