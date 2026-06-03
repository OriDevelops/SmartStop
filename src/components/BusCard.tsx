import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import type { Line } from '../data/data'
import { ArrivalBadge } from './ArrivalBadge'
import type { Language } from '../i18n'

interface Props {
  line: Line
  onClick: () => void
}

export function BusCard({ line, onClick }: Props) {
  const { i18n, t } = useTranslation()
  const lang = i18n.language as Language
  const unavailable = line.eta === null

  if (unavailable) {
    return (
      <div className="bg-white/50 rounded-2xl p-4 flex items-center gap-4 opacity-50">
        <div className="w-14 h-14 rounded-xl bg-gray-300 flex items-center justify-center flex-shrink-0">
          <span className="text-gray-500 font-black text-xl">{line.num}</span>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-gray-500 font-semibold text-base truncate">{line.routeName[lang]}</p>
          <p className="text-gray-400 text-sm">{t('station.notArriving')}</p>
        </div>
      </div>
    )
  }

  const badgeColor = line.intercity ? 'bg-transit-blue' : 'bg-purple-600'

  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="w-full bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm active:shadow-md transition-shadow text-start"
    >
      <div
        className={`w-14 h-14 rounded-xl ${badgeColor} flex items-center justify-center flex-shrink-0 shadow-md`}
      >
        <span className="text-white font-black text-xl">{line.num}</span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-navy font-semibold text-base truncate">{line.routeName[lang]}</p>
        <p className="text-gray-500 text-sm mt-0.5">
          {line.intercity ? t('line.intercity') : t('line.city')}
        </p>
        <p className="text-navy font-semibold text-sm mt-1">
          {t('line.arrivesIn', { count: line.eta! })}
        </p>
      </div>
      <div className="flex-shrink-0">
        <ArrivalBadge eta={line.eta!} />
      </div>
    </motion.button>
  )
}
