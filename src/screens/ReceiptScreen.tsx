import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import type { Destination, Line } from '../data/data'
import { formatPrice, station } from '../data/data'
import type { PaymentMethodId } from '../data/data'
import type { Language } from '../i18n'

interface Props {
  line: Line
  destination: Destination | null
  paymentMethod: PaymentMethodId
  onHome: () => void
}

function ZigzagEdge() {
  const teeth = 18
  const w = 10
  const h = 7
  const total = teeth * w
  let d = `M0,${h}`
  for (let i = 0; i < teeth; i++) {
    d += ` L${i * w + w / 2},0 L${(i + 1) * w},${h}`
  }
  d += ` L${total},${h} Z`
  return (
    <svg
      viewBox={`0 0 ${total} ${h}`}
      preserveAspectRatio="none"
      className="w-full"
      style={{ height: 7, display: 'block' }}
    >
      <path d={d} fill="#FEFCF8" />
    </svg>
  )
}

function QRSmall() {
  return (
    <svg width="90" height="90" viewBox="0 0 120 120" fill="none">
      <rect width="120" height="120" fill="white" rx="4"/>
      <rect x="8" y="8" width="34" height="34" rx="2" fill="#111"/>
      <rect x="14" y="14" width="22" height="22" rx="1" fill="white"/>
      <rect x="18" y="18" width="14" height="14" rx="1" fill="#111"/>
      <rect x="78" y="8" width="34" height="34" rx="2" fill="#111"/>
      <rect x="84" y="14" width="22" height="22" rx="1" fill="white"/>
      <rect x="88" y="18" width="14" height="14" rx="1" fill="#111"/>
      <rect x="8" y="78" width="34" height="34" rx="2" fill="#111"/>
      <rect x="14" y="84" width="22" height="22" rx="1" fill="white"/>
      <rect x="18" y="88" width="14" height="14" rx="1" fill="#111"/>
      <rect x="50" y="8" width="6" height="6" fill="#111"/>
      <rect x="62" y="8" width="6" height="6" fill="#111"/>
      <rect x="50" y="20" width="6" height="6" fill="#111"/>
      <rect x="56" y="14" width="6" height="6" fill="#111"/>
      <rect x="62" y="20" width="6" height="6" fill="#111"/>
      <rect x="50" y="32" width="6" height="6" fill="#111"/>
      <rect x="8" y="50" width="6" height="6" fill="#111"/>
      <rect x="20" y="50" width="6" height="6" fill="#111"/>
      <rect x="32" y="50" width="6" height="6" fill="#111"/>
      <rect x="8" y="62" width="6" height="6" fill="#111"/>
      <rect x="20" y="62" width="6" height="6" fill="#111"/>
      <rect x="50" y="50" width="6" height="6" fill="#111"/>
      <rect x="62" y="50" width="6" height="6" fill="#111"/>
      <rect x="74" y="50" width="6" height="6" fill="#111"/>
      <rect x="86" y="50" width="6" height="6" fill="#111"/>
      <rect x="98" y="50" width="6" height="6" fill="#111"/>
      <rect x="50" y="62" width="6" height="6" fill="#111"/>
      <rect x="74" y="62" width="6" height="6" fill="#111"/>
      <rect x="98" y="62" width="6" height="6" fill="#111"/>
      <rect x="50" y="74" width="6" height="6" fill="#111"/>
      <rect x="62" y="74" width="6" height="6" fill="#111"/>
      <rect x="86" y="74" width="6" height="6" fill="#111"/>
      <rect x="50" y="86" width="6" height="6" fill="#111"/>
      <rect x="74" y="86" width="6" height="6" fill="#111"/>
      <rect x="86" y="86" width="6" height="6" fill="#111"/>
      <rect x="50" y="98" width="6" height="6" fill="#111"/>
      <rect x="74" y="98" width="6" height="6" fill="#111"/>
      <rect x="50" y="110" width="6" height="6" fill="#111"/>
      <rect x="74" y="110" width="6" height="6" fill="#111"/>
      <rect x="98" y="110" width="6" height="6" fill="#111"/>
    </svg>
  )
}

const PRINT_DURATION = 2.0

export function ReceiptScreen({ line, destination, paymentMethod, onHome }: Props) {
  const { i18n, t } = useTranslation()
  const lang = i18n.language as Language

  const price = destination ? destination.price : line.price
  const now = new Date()
  const dateStr = now.toLocaleDateString(lang === 'ar' ? 'ar' : lang === 'en' ? 'en-GB' : 'he-IL')
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

  const paymentLabel: Record<PaymentMethodId, string> = {
    ravkav: t('payment.ravkav'),
    qr: t('payment.qr'),
    credit: t('payment.credit'),
    wallet: t('payment.wallet'),
  }

  const rows = [
    { label: t('confirm.line'),    value: `${line.num}` },
    { label: t('confirm.station'), value: station.name[lang] },
    ...(destination
      ? [{ label: t('confirm.destination'), value: destination.name[lang] }]
      : [{ label: t('confirm.destination'), value: t('confirm.cityLine') }]),
    { label: t('confirm.payment'), value: paymentLabel[paymentMethod] },
    { label: t('confirm.price'),   value: `₪${formatPrice(price)}`, bold: true },
  ]

  return (
    <motion.div
      initial={{ x: '100%', opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: '-100%', opacity: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="flex flex-col min-h-svh bg-gray-200"
    >
      {/* Top space */}
      <div className="h-14" />

      {/* Printer body */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
        className="mx-6"
      >
        <div className="bg-gray-700 rounded-2xl pt-4 pb-0 px-4 shadow-2xl">
          {/* Top bar with lights */}
          <div className="flex items-center justify-between mb-3 px-1">
            <div className="flex gap-1.5">
              <div className="w-2 h-2 rounded-full bg-gray-500" />
              <div className="w-2 h-2 rounded-full bg-gray-500" />
            </div>
            <motion.div
              animate={{ opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.1, repeat: Infinity }}
              className="w-2.5 h-2.5 rounded-full bg-green-400 shadow-[0_0_6px_2px_rgba(74,222,128,0.5)]"
            />
          </div>
          {/* Printer front panel */}
          <div className="bg-gray-600 rounded-t-xl h-10 flex items-center justify-center relative">
            <div className="text-gray-400 text-xs font-bold tracking-widest uppercase">SmartStop</div>
            {/* Paper slot */}
            <div className="absolute bottom-0 start-6 end-6 h-[5px] bg-gray-900 rounded-t" />
          </div>
        </div>
      </motion.div>

      {/* Receipt paper sliding out */}
      <div className="mx-6 relative z-10">
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: 'auto' }}
          transition={{ duration: PRINT_DURATION, ease: [0.15, 0, 0.3, 1] }}
          className="overflow-hidden"
          style={{ originY: 0 }}
        >
          {/* Zigzag top edge */}
          <div className="bg-gray-700 pt-0">
            <ZigzagEdge />
          </div>

          {/* Receipt body */}
          <div className="bg-[#FEFCF8] px-5 pt-4 pb-6 shadow-[0_8px_30px_rgba(0,0,0,0.2)]">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: PRINT_DURATION * 0.15 }}
              className="text-center mb-4"
            >
              <div className="font-black text-lg tracking-widest text-gray-900 uppercase">SmartStop</div>
              <div className="text-gray-400 text-xs mt-0.5">{t('receipt.title')}</div>
              <div className="text-gray-400 text-xs">{dateStr} · {timeStr}</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: PRINT_DURATION * 0.2 }}
              className="border-t border-dashed border-gray-300 mb-4"
            />

            {/* Rows */}
            {rows.map((row, i) => (
              <motion.div
                key={row.label}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: PRINT_DURATION * (0.25 + i * 0.13) }}
                className="flex justify-between items-baseline gap-3 mb-2.5"
              >
                <span className="text-gray-500 text-xs uppercase tracking-wide">{row.label}</span>
                <span className={`text-gray-900 text-sm text-end ${row.bold ? 'font-black text-base' : 'font-semibold'}`}>
                  {row.value}
                </span>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: PRINT_DURATION * 0.9 }}
              className="border-t border-dashed border-gray-300 mt-4 mb-5"
            />

            {/* QR Code */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: PRINT_DURATION * 0.95 }}
              className="flex flex-col items-center gap-2"
            >
              <QRSmall />
              <div className="text-gray-400 text-[10px] tracking-widest font-mono">
                SS-{line.num}-{Date.now().toString(36).toUpperCase().slice(-6)}
              </div>
            </motion.div>

            {/* Barcode decoration */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: PRINT_DURATION * 1.05 }}
              className="mt-5 flex justify-center"
            >
              <svg width="160" height="28" viewBox="0 0 160 28">
                {Array.from({ length: 40 }).map((_, i) => {
                  const widths = [1, 1, 2, 1, 3, 1, 2, 1, 1, 2, 3, 1, 1, 2, 1, 1, 3, 2, 1, 1, 2, 1, 1, 3, 1, 2, 1, 1, 2, 1, 3, 1, 1, 2, 1, 2, 1, 1, 3, 2]
                  const x = widths.slice(0, i).reduce((a, b) => a + b * 4, 0)
                  return (
                    <rect
                      key={i}
                      x={x}
                      y={0}
                      width={widths[i] * 4 - 1}
                      height={28}
                      fill={i % 2 === 0 ? '#111' : 'transparent'}
                    />
                  )
                })}
              </svg>
            </motion.div>
          </div>

          {/* Bottom torn edge */}
          <svg
            viewBox="0 0 180 7"
            preserveAspectRatio="none"
            className="w-full"
            style={{ height: 7, display: 'block' }}
          >
            <path
              d={(() => {
                const t2 = 18; const w2 = 10; const h2 = 7
                let d2 = `M0,0 L${t2 * w2},0`
                for (let i = t2; i > 0; i--) {
                  d2 += ` L${i * w2 - w2 / 2},${h2} L${(i - 1) * w2},0`
                }
                return d2 + ' Z'
              })()}
              fill="#FEFCF8"
            />
          </svg>
        </motion.div>
      </div>

      {/* Home button — appears after printing done */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: PRINT_DURATION + 0.3, duration: 0.4 }}
        className="px-6 mt-6 pb-10"
      >
        <button
          onClick={onHome}
          className="w-full py-4 rounded-2xl font-bold text-base bg-navy text-white shadow-lg flex items-center justify-center gap-2"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
          </svg>
          {t('receipt.home')}
        </button>
      </motion.div>
    </motion.div>
  )
}
