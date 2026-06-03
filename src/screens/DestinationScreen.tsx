import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import type { Destination, Line } from '../data/data'
import { formatPrice } from '../data/data'
import type { Language } from '../i18n'

interface Props {
  line: Line
  onBack: () => void
  onSelect: (dest: Destination) => void
}

export function DestinationScreen({ line, onBack, onSelect }: Props) {
  const { i18n, t } = useTranslation()
  const lang = i18n.language as Language
  const [selected, setSelected] = useState<string | null>(null)

  const selectedDest = line.destinations.find((d) => d.id === selected)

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
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-white/70 hover:text-white mb-5 transition-colors min-h-[44px]"
        >
          <svg
            width="20" height="20" viewBox="0 0 24 24" fill="currentColor"
            className={lang === 'en' ? '' : 'rotate-180'}
          >
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
          </svg>
          <span className="font-medium">{t('back')}</span>
        </button>

        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-xl bg-transit-blue flex items-center justify-center shadow-lg flex-shrink-0">
            <span className="text-white font-black text-2xl">{line.num}</span>
          </div>
          <div>
            <p className="text-white font-bold text-lg">{line.routeName[lang]}</p>
            <p className="text-white/60 text-sm">{t('destination.subtitle')}</p>
          </div>
        </div>
      </div>

      {/* Destinations */}
      <div className="flex-1 px-4 py-5">
        <h2 className="text-navy font-bold text-base mb-4">{t('destination.title')}</h2>
        <div className="space-y-3">
          {line.destinations.map((dest) => (
            <motion.button
              key={dest.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelected(dest.id)}
              className={`w-full rounded-2xl p-4 flex items-center gap-4 transition-all text-start ${
                selected === dest.id
                  ? 'bg-transit-blue shadow-md'
                  : 'bg-white shadow-sm'
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                  selected === dest.id
                    ? 'border-white bg-white'
                    : 'border-gray-300 bg-white'
                }`}
              >
                {selected === dest.id && (
                  <div className="w-3 h-3 rounded-full bg-transit-blue" />
                )}
              </div>
              <span
                className={`flex-1 font-semibold text-base ${
                  selected === dest.id ? 'text-white' : 'text-navy'
                }`}
              >
                {dest.name[lang]}
              </span>
              <span
                className={`font-black text-base flex-shrink-0 ${
                  selected === dest.id ? 'text-white' : 'text-transit-green'
                }`}
              >
                ₪{formatPrice(dest.price)}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Continue */}
      <div className="px-4 pb-8 pt-4">
        <motion.button
          whileTap={{ scale: 0.97 }}
          disabled={!selected}
          onClick={() => selectedDest && onSelect(selectedDest)}
          className={`w-full py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3 ${
            selected
              ? 'bg-transit-blue text-white shadow-lg'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          <span>{t('destination.continue')}</span>
          {selectedDest && (
            <span className="bg-white/20 px-2.5 py-0.5 rounded-full text-base font-black">
              ₪{formatPrice(selectedDest.price)}
            </span>
          )}
        </motion.button>
      </div>
    </motion.div>
  )
}
