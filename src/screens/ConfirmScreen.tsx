import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import type { Destination, Line } from '../data/data'
import { COUNTDOWN_SECONDS, formatPrice, station } from '../data/data'
import type { PaymentMethodId } from '../data/data'
import type { Language } from '../i18n'
import { QRScanAnimation } from '../components/QRScanAnimation'

const PRINT_DURATION = 2.2

interface Props {
  line: Line
  destination: Destination | null
  paymentMethod: PaymentMethodId
  onCancel: () => void
  onHome: () => void
}

function ZigzagEdge({ fill }: { fill: string }) {
  const teeth = 18; const w = 10; const h = 7; const total = teeth * w
  let d = `M0,${h}`
  for (let i = 0; i < teeth; i++) d += ` L${i * w + w / 2},0 L${(i + 1) * w},${h}`
  d += ` L${total},${h} Z`
  return (
    <svg viewBox={`0 0 ${total} ${h}`} preserveAspectRatio="none" style={{ height: 7, display: 'block', width: '100%' }}>
      <path d={d} fill={fill} />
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
      <rect x="50" y="8"   width="6" height="6" fill="#111"/>
      <rect x="62" y="8"   width="6" height="6" fill="#111"/>
      <rect x="56" y="14"  width="6" height="6" fill="#111"/>
      <rect x="50" y="20"  width="6" height="6" fill="#111"/>
      <rect x="62" y="20"  width="6" height="6" fill="#111"/>
      <rect x="50" y="32"  width="6" height="6" fill="#111"/>
      <rect x="8"  y="50"  width="6" height="6" fill="#111"/>
      <rect x="20" y="50"  width="6" height="6" fill="#111"/>
      <rect x="32" y="50"  width="6" height="6" fill="#111"/>
      <rect x="8"  y="62"  width="6" height="6" fill="#111"/>
      <rect x="20" y="62"  width="6" height="6" fill="#111"/>
      <rect x="50" y="50"  width="6" height="6" fill="#111"/>
      <rect x="62" y="50"  width="6" height="6" fill="#111"/>
      <rect x="74" y="50"  width="6" height="6" fill="#111"/>
      <rect x="86" y="50"  width="6" height="6" fill="#111"/>
      <rect x="98" y="50"  width="6" height="6" fill="#111"/>
      <rect x="50" y="62"  width="6" height="6" fill="#111"/>
      <rect x="74" y="62"  width="6" height="6" fill="#111"/>
      <rect x="50" y="74"  width="6" height="6" fill="#111"/>
      <rect x="62" y="74"  width="6" height="6" fill="#111"/>
      <rect x="86" y="74"  width="6" height="6" fill="#111"/>
      <rect x="50" y="86"  width="6" height="6" fill="#111"/>
      <rect x="74" y="86"  width="6" height="6" fill="#111"/>
      <rect x="86" y="86"  width="6" height="6" fill="#111"/>
      <rect x="50" y="98"  width="6" height="6" fill="#111"/>
      <rect x="74" y="98"  width="6" height="6" fill="#111"/>
      <rect x="50" y="110" width="6" height="6" fill="#111"/>
      <rect x="74" y="110" width="6" height="6" fill="#111"/>
      <rect x="98" y="110" width="6" height="6" fill="#111"/>
    </svg>
  )
}

export function ConfirmScreen({ line, destination, paymentMethod, onCancel, onHome }: Props) {
  const { i18n, t } = useTranslation()
  const lang = i18n.language as Language
  const [secondsLeft, setSecondsLeft] = useState(COUNTDOWN_SECONDS)
  const [missed, setMissed] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) { clearInterval(intervalRef.current!); setMissed(true); return 0 }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(intervalRef.current!)
  }, [])

  const minutes = Math.floor(secondsLeft / 60)
  const progress = secondsLeft / COUNTDOWN_SECONDS
  const price = destination ? destination.price : line.price

  const paymentLabel: Record<PaymentMethodId, string> = {
    ravkav: t('payment.ravkav'),
    qr: t('payment.qr'),
    credit: t('payment.credit'),
    wallet: t('payment.wallet'),
  }

  const receiptRows = [
    { label: t('confirm.line'),        value: `${line.num}` },
    { label: t('confirm.station'),     value: station.name[lang] },
    { label: t('confirm.destination'), value: destination ? destination.name[lang] : t('confirm.cityLine') },
    { label: t('confirm.payment'),     value: paymentLabel[paymentMethod] },
    { label: t('confirm.price'),       value: `₪${formatPrice(price)}`, bold: true },
  ]

  const now = new Date()
  const dateStr = now.toLocaleDateString(lang === 'en' ? 'en-GB' : lang === 'ar' ? 'ar' : 'he-IL')
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

  function handleCancel() {
    const confirmed = window.confirm(t('confirm.cancelConfirm'))
    if (confirmed) onCancel()
  }

  return (
    <motion.div
      initial={{ x: '100%', opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: '-100%', opacity: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="flex flex-col min-h-svh bg-gray-100"
    >
      {/* Success Header */}
      <div className="bg-transit-green px-4 pt-12 pb-8 text-center">
        <div className="flex items-center mb-6">
          <button
            onClick={handleCancel}
            className="flex items-center gap-2 text-white/70 hover:text-white transition-colors min-h-[44px]"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"
              className={lang === 'en' ? '' : 'rotate-180'}>
              <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
            </svg>
            <span className="font-medium">{t('back')}</span>
          </button>
        </div>
        <motion.div
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20, delay: 0.2 }}
          className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-5 shadow-xl"
        >
          <svg width="40" height="40" viewBox="0 0 24 24" fill="#2E7D32">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
          </svg>
        </motion.div>
        <h1 className="text-white font-black text-2xl mb-2">{t('confirm.title')}</h1>
        <p className="text-white/80 text-base">{t('confirm.subtitle')}</p>
      </div>

      <div className="flex-1 px-4 py-5 space-y-4">
        {/* Countdown */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <p className="text-navy font-semibold">{t('confirm.arriving')}</p>
            <p className="text-transit-blue font-black text-2xl tabular-nums">
              {t('line.min', { count: minutes > 0 ? minutes : 1 })}
            </p>
          </div>
          <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-transit-blue rounded-full"
              style={{ width: `${progress * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* QR scan animation */}
        <AnimatePresence>
          {paymentMethod === 'qr' && (
            <motion.div
              initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm"
            >
              <QRScanAnimation />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Missed bus banner */}
        <AnimatePresence>
          {missed && (
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="bg-red-50 border border-red-200 rounded-2xl p-4"
            >
              <p className="text-red-700 font-bold text-center">{t('confirm.missed')}</p>
              <p className="text-red-600 text-sm text-center mt-1">{t('confirm.refund')}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Printer + Receipt ── */}
        <div>
          {/* Printer body */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.35 }}
            className="bg-gray-700 rounded-2xl pt-3 pb-0 px-4 shadow-xl mx-2"
          >
            <div className="flex items-center justify-between mb-2 px-1">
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
            <div className="bg-gray-600 rounded-t-xl h-9 flex items-center justify-center relative">
              <span className="text-gray-400 text-[10px] font-bold tracking-widest uppercase">SmartStop</span>
              <div className="absolute bottom-0 start-6 end-6 h-[5px] bg-gray-900 rounded-t" />
            </div>
          </motion.div>

          {/* Receipt slides out */}
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            transition={{ delay: 0.6, duration: PRINT_DURATION, ease: [0.15, 0, 0.3, 1] }}
            className="overflow-hidden mx-2"
          >
            {/* Zigzag top */}
            <div className="bg-gray-600">
              <ZigzagEdge fill="#FEFCF8" />
            </div>

            {/* Paper */}
            <div className="bg-[#FEFCF8] px-5 pt-4 pb-5 shadow-[0_6px_24px_rgba(0,0,0,0.15)]">
              {/* Header */}
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ delay: 0.6 + PRINT_DURATION * 0.12 }}
                className="text-center mb-4"
              >
                <div className="font-black text-base tracking-widest text-gray-900 uppercase">SmartStop</div>
                <div className="text-gray-400 text-xs mt-0.5">{t('receipt.title')}</div>
                <div className="text-gray-400 text-xs">{dateStr} · {timeStr}</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ delay: 0.6 + PRINT_DURATION * 0.18 }}
                className="border-t border-dashed border-gray-300 mb-4"
              />

              {receiptRows.map((row, i) => (
                <motion.div
                  key={row.label}
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 + PRINT_DURATION * (0.22 + i * 0.13) }}
                  className="flex justify-between items-baseline gap-3 mb-2.5"
                >
                  <span className="text-gray-500 text-xs uppercase tracking-wide shrink-0">{row.label}</span>
                  <span className={`text-gray-900 text-sm text-end ${row.bold ? 'font-black text-base' : 'font-semibold'}`}>
                    {row.value}
                  </span>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ delay: 0.6 + PRINT_DURATION * 0.9 }}
                className="border-t border-dashed border-gray-300 mt-3 mb-4"
              />

              {/* QR */}
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ delay: 0.6 + PRINT_DURATION * 0.95 }}
                className="flex flex-col items-center gap-1.5"
              >
                <QRSmall />
                <div className="text-gray-400 text-[10px] tracking-widest font-mono">
                  SS-{line.num}-{Date.now().toString(36).toUpperCase().slice(-6)}
                </div>
              </motion.div>

              {/* Barcode */}
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ delay: 0.6 + PRINT_DURATION * 1.05 }}
                className="mt-4 flex justify-center"
              >
                <svg width="160" height="24" viewBox="0 0 160 24">
                  {Array.from({ length: 40 }).map((_, i) => {
                    const ws = [1,1,2,1,3,1,2,1,1,2,3,1,1,2,1,1,3,2,1,1,2,1,1,3,1,2,1,1,2,1,3,1,1,2,1,2,1,1,3,2]
                    const x = ws.slice(0, i).reduce((a, b) => a + b * 4, 0)
                    return i % 2 === 0
                      ? <rect key={i} x={x} y={0} width={ws[i] * 4 - 1} height={24} fill="#111" />
                      : null
                  })}
                </svg>
              </motion.div>
            </div>

            {/* Torn bottom edge */}
            <div className="bg-[#FEFCF8]">
              <ZigzagEdge fill="#e5e7eb" />
            </div>
          </motion.div>
        </div>

        {/* Home button — appears after printing */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 + PRINT_DURATION + 0.3, duration: 0.4 }}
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

        <div className="pb-4" />
      </div>
    </motion.div>
  )
}

function TicketRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-gray-500 text-sm">{label}</span>
      <span className={`font-semibold text-sm text-end ${highlight ? 'text-transit-green text-base font-black' : 'text-navy'}`}>
        {value}
      </span>
    </div>
  )
}
