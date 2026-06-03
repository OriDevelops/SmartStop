import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import type { Destination, Line } from './data/data'
import type { PaymentMethodId } from './data/data'
import { StationScreen } from './screens/StationScreen'
import { DestinationScreen } from './screens/DestinationScreen'
import { PaymentScreen } from './screens/PaymentScreen'
import { ConfirmScreen } from './screens/ConfirmScreen'

type Screen = 'station' | 'destination' | 'payment' | 'confirm'

export default function App() {
  useTranslation()
  const [screen, setScreen] = useState<Screen>('station')
  const [selectedLine, setSelectedLine] = useState<Line | null>(null)
  const [selectedDest, setSelectedDest] = useState<Destination | null>(null)
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId | null>(null)

  function handleLineSelect(line: Line) {
    setSelectedLine(line)
    setSelectedDest(null)
    setScreen(line.intercity ? 'destination' : 'payment')
  }

  function handleDestSelect(dest: Destination) {
    setSelectedDest(dest)
    setScreen('payment')
  }

  function handlePaymentConfirm(method: PaymentMethodId) {
    setPaymentMethod(method)
    setScreen('confirm')
  }

  function handleHome() {
    setSelectedLine(null)
    setSelectedDest(null)
    setPaymentMethod(null)
    setScreen('station')
  }

  return (
    <div className="relative overflow-hidden min-h-svh">
      <AnimatePresence mode="wait">
        {screen === 'station' && (
          <StationScreen key="station" onSelectLine={handleLineSelect} />
        )}
        {screen === 'destination' && selectedLine && (
          <DestinationScreen
            key="destination"
            line={selectedLine}
            onBack={() => setScreen('station')}
            onSelect={handleDestSelect}
          />
        )}
        {screen === 'payment' && selectedLine && (
          <PaymentScreen
            key="payment"
            line={selectedLine}
            destination={selectedDest}
            onBack={() => selectedLine.intercity ? setScreen('destination') : setScreen('station')}
            onConfirm={handlePaymentConfirm}
          />
        )}
        {screen === 'confirm' && selectedLine && paymentMethod && (
          <ConfirmScreen
            key="confirm"
            line={selectedLine}
            destination={selectedDest}
            paymentMethod={paymentMethod}
            onCancel={handleHome}
            onHome={handleHome}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
