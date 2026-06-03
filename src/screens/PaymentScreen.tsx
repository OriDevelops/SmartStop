import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { paymentMethods, type PaymentMethodId } from '../data/data'
import type { Destination, Line } from '../data/data'
import type { Language } from '../i18n'

interface Props {
  line: Line
  destination: Destination | null
  onBack: () => void
  onConfirm: (method: PaymentMethodId) => void
}

export function PaymentScreen({ line, destination, onBack, onConfirm }: Props) {
  const { i18n, t } = useTranslation()
  const lang = i18n.language as Language
  const [selected, setSelected] = useState<PaymentMethodId | null>(null)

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

        <div className="flex items-center gap-3 mb-4">
          <div className="w-14 h-14 rounded-xl bg-transit-blue flex items-center justify-center shadow-lg flex-shrink-0">
            <span className="text-white font-black text-2xl">{line.num}</span>
          </div>
          <div className="min-w-0">
            <p className="text-white font-bold text-lg truncate">{line.routeName[lang]}</p>
            {destination && (
              <p className="text-white/60 text-sm truncate">→ {destination.name[lang]}</p>
            )}
          </div>
        </div>
      </div>

      {/* Payment Options */}
      <div className="flex-1 px-4 py-5">
        <h2 className="text-navy font-bold text-base mb-1">{t('payment.title')}</h2>
        <p className="text-gray-500 text-sm mb-5">{t('payment.subtitle')}</p>

        <div className="space-y-3">
          {paymentMethods.map((method) => (
            <motion.button
              key={method.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelected(method.id)}
              className={`w-full rounded-2xl px-5 py-4 flex items-center gap-4 text-start transition-all min-h-[72px] ${
                selected === method.id
                  ? 'bg-transit-blue shadow-lg'
                  : 'bg-white shadow-sm'
              }`}
            >
              <span className="text-3xl flex-shrink-0">{method.icon}</span>
              <span
                className={`font-semibold text-lg ${
                  selected === method.id ? 'text-white' : 'text-navy'
                }`}
              >
                {t(method.labelKey)}
              </span>
              {selected === method.id && (
                <div className="ms-auto">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                </div>
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Confirm */}
      <div className="px-4 pb-8 pt-4">
        <motion.button
          whileTap={{ scale: 0.97 }}
          disabled={!selected}
          onClick={() => selected && onConfirm(selected)}
          className={`w-full py-4 rounded-2xl font-bold text-lg transition-all ${
            selected
              ? 'bg-transit-green text-white shadow-lg'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          {t('payment.confirm')}
        </motion.button>
      </div>
    </motion.div>
  )
}
