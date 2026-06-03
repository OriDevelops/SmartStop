import { useTranslation } from 'react-i18next'

interface Props {
  eta: number
}

export function ArrivalBadge({ eta }: Props) {
  const { t } = useTranslation()

  const color =
    eta < 4
      ? 'bg-red-500'
      : eta <= 8
      ? 'bg-orange-400'
      : 'bg-transit-green'

  return (
    <span
      className={`${color} text-white text-sm font-bold px-3 py-1.5 rounded-full min-w-[72px] text-center inline-block`}
    >
      {t('line.min', { count: eta })}
    </span>
  )
}
