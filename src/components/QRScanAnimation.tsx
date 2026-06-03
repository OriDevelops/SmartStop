import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'

function QRCodeSVG() {
  return (
    <svg width="110" height="110" viewBox="0 0 120 120" fill="none">
      <rect width="120" height="120" fill="white" rx="6"/>
      <rect x="8" y="8" width="34" height="34" rx="3" fill="#0A2342"/>
      <rect x="14" y="14" width="22" height="22" rx="1" fill="white"/>
      <rect x="18" y="18" width="14" height="14" rx="1" fill="#0A2342"/>
      <rect x="78" y="8" width="34" height="34" rx="3" fill="#0A2342"/>
      <rect x="84" y="14" width="22" height="22" rx="1" fill="white"/>
      <rect x="88" y="18" width="14" height="14" rx="1" fill="#0A2342"/>
      <rect x="8" y="78" width="34" height="34" rx="3" fill="#0A2342"/>
      <rect x="14" y="84" width="22" height="22" rx="1" fill="white"/>
      <rect x="18" y="88" width="14" height="14" rx="1" fill="#0A2342"/>
      <rect x="50" y="8" width="6" height="6" fill="#0A2342"/>
      <rect x="62" y="8" width="6" height="6" fill="#0A2342"/>
      <rect x="50" y="20" width="6" height="6" fill="#0A2342"/>
      <rect x="56" y="14" width="6" height="6" fill="#0A2342"/>
      <rect x="62" y="20" width="6" height="6" fill="#0A2342"/>
      <rect x="50" y="32" width="6" height="6" fill="#0A2342"/>
      <rect x="62" y="32" width="6" height="6" fill="#0A2342"/>
      <rect x="8" y="50" width="6" height="6" fill="#0A2342"/>
      <rect x="20" y="50" width="6" height="6" fill="#0A2342"/>
      <rect x="32" y="50" width="6" height="6" fill="#0A2342"/>
      <rect x="8" y="62" width="6" height="6" fill="#0A2342"/>
      <rect x="20" y="62" width="6" height="6" fill="#0A2342"/>
      <rect x="32" y="62" width="6" height="6" fill="#0A2342"/>
      <rect x="50" y="50" width="6" height="6" fill="#0A2342"/>
      <rect x="62" y="50" width="6" height="6" fill="#0A2342"/>
      <rect x="74" y="50" width="6" height="6" fill="#0A2342"/>
      <rect x="86" y="50" width="6" height="6" fill="#0A2342"/>
      <rect x="98" y="50" width="6" height="6" fill="#0A2342"/>
      <rect x="110" y="50" width="6" height="6" fill="#0A2342"/>
      <rect x="50" y="62" width="6" height="6" fill="#0A2342"/>
      <rect x="74" y="62" width="6" height="6" fill="#0A2342"/>
      <rect x="98" y="62" width="6" height="6" fill="#0A2342"/>
      <rect x="50" y="74" width="6" height="6" fill="#0A2342"/>
      <rect x="62" y="74" width="6" height="6" fill="#0A2342"/>
      <rect x="86" y="74" width="6" height="6" fill="#0A2342"/>
      <rect x="110" y="74" width="6" height="6" fill="#0A2342"/>
      <rect x="50" y="86" width="6" height="6" fill="#0A2342"/>
      <rect x="74" y="86" width="6" height="6" fill="#0A2342"/>
      <rect x="86" y="86" width="6" height="6" fill="#0A2342"/>
      <rect x="98" y="86" width="6" height="6" fill="#0A2342"/>
      <rect x="50" y="98" width="6" height="6" fill="#0A2342"/>
      <rect x="62" y="98" width="6" height="6" fill="#0A2342"/>
      <rect x="86" y="98" width="6" height="6" fill="#0A2342"/>
      <rect x="110" y="98" width="6" height="6" fill="#0A2342"/>
      <rect x="50" y="110" width="6" height="6" fill="#0A2342"/>
      <rect x="74" y="110" width="6" height="6" fill="#0A2342"/>
      <rect x="98" y="110" width="6" height="6" fill="#0A2342"/>
    </svg>
  )
}

export function QRScanAnimation() {
  const { t } = useTranslation()
  const [verified, setVerified] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVerified(true), 2600)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="flex flex-col items-center gap-4 py-6">
      {/* Phone frame */}
      <div
        className="relative bg-gray-900 rounded-[28px] shadow-2xl flex flex-col items-center overflow-hidden"
        style={{ width: 180, height: 260 }}
      >
        {/* Top notch */}
        <div className="w-16 h-5 bg-black rounded-b-2xl mt-2 z-10" />

        {/* Camera screen area */}
        <div className="flex-1 w-full flex flex-col items-center justify-center px-4 pb-4">
          {/* Viewfinder */}
          <div className="relative rounded-xl overflow-hidden" style={{ width: 130, height: 130 }}>
            {/* Dark overlay with hole effect — just a white QR on dark bg */}
            <div className="absolute inset-0 bg-black/60" />
            <div className="absolute inset-0 flex items-center justify-center">
              <QRCodeSVG />
            </div>

            {/* Corner brackets */}
            {[
              'top-0 start-0',
              'top-0 end-0 rotate-90',
              'bottom-0 end-0 rotate-180',
              'bottom-0 start-0 -rotate-90',
            ].map((pos, i) => (
              <div key={i} className={`absolute ${pos} w-5 h-5`}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M2 12V2h10" stroke="#4ADE80" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            ))}

            {/* Scan beam */}
            <AnimatePresence>
              {!verified && (
                <motion.div
                  className="absolute start-0 end-0 h-0.5 pointer-events-none"
                  style={{
                    background: 'linear-gradient(to right, transparent, #4ADE80, #4ADE80, transparent)',
                    boxShadow: '0 0 8px 3px rgba(74,222,128,0.5)',
                  }}
                  animate={{ top: ['8%', '88%', '8%'] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}
            </AnimatePresence>

            {/* Verified overlay */}
            <AnimatePresence>
              {verified && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 bg-green-500/80 flex items-center justify-center rounded-xl"
                >
                  <motion.svg
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                    width="48" height="48" viewBox="0 0 24 24" fill="white"
                  >
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </motion.svg>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom home indicator */}
        <div className="w-20 h-1 bg-gray-600 rounded-full mb-3" />

        {/* Side button */}
        <div className="absolute -end-1 top-20 w-1 h-8 bg-gray-700 rounded-s-sm" />
        <div className="absolute -end-1 top-32 w-1 h-6 bg-gray-700 rounded-s-sm" />
        <div className="absolute -start-1 top-24 w-1 h-10 bg-gray-700 rounded-e-sm" />
      </div>

      {/* Status label */}
      <motion.div
        key={verified ? 'verified' : 'scanning'}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className={`flex items-center gap-2 font-semibold text-sm px-4 py-2 rounded-full ${
          verified ? 'bg-green-100 text-green-700' : 'bg-blue-50 text-transit-blue'
        }`}
      >
        {verified ? (
          <>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
            </svg>
            {t('qr.verified')}
          </>
        ) : (
          <>
            <motion.span
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 0.9, repeat: Infinity }}
            >
              ●
            </motion.span>
            {t('qr.scanning')}
          </>
        )}
      </motion.div>
    </div>
  )
}
