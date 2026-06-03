import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { station, lines } from '../data/data'
import { BusCard } from '../components/BusCard'
import { LanguageSwitcher } from '../components/LanguageSwitcher'
import type { Language } from '../i18n'
import type { Line } from '../data/data'

interface Props {
  onSelectLine: (line: Line) => void
}

export function StationScreen({ onSelectLine }: Props) {
  const { i18n, t } = useTranslation()
  const lang = i18n.language as Language

  const available = lines.filter((l) => l.eta !== null)
  const unavailable = lines.filter((l) => l.eta === null)

  return (
    <motion.div
      initial={{ x: '100%', opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: '-100%', opacity: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="flex flex-col min-h-svh"
    >
      {/* Header */}
      <div className="bg-navy px-4 pt-12 pb-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-transit-blue rounded-xl flex items-center justify-center shadow-lg">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
            </div>
            <span className="text-white font-black text-xl tracking-tight">SmartStop</span>
          </div>
          <LanguageSwitcher />
        </div>

        {/* Station Info */}
        <div className="bg-white/10 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2.5 h-2.5 bg-green-400 rounded-full pulse-dot" />
            <span className="text-green-400 text-xs font-semibold uppercase tracking-wide">
              {t('station.gps')}
            </span>
          </div>
          <h1 className="text-white font-bold text-xl leading-tight">
            {station.name[lang]}
          </h1>
          <p className="text-white/60 text-sm mt-1">#{station.id}</p>
        </div>
      </div>

      {/* Lines */}
      <div className="flex-1 px-4 py-5 space-y-3">
        <h2 className="text-navy font-bold text-base mb-4">{t('station.arriving')}</h2>

        {available.map((line) => (
          <BusCard
            key={line.num}
            line={line}
            onClick={() => onSelectLine(line)}
          />
        ))}

        {unavailable.length > 0 && (
          <div className="mt-6 space-y-3">
            {unavailable.map((line) => (
              <BusCard key={line.num} line={line} onClick={() => {}} />
            ))}
          </div>
        )}
      </div>

      {/* Bottom safe area */}
      <div className="h-6" />
    </motion.div>
  )
}
