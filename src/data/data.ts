export type LocaleString = { he: string; en: string; ar: string }

export interface Destination {
  id: string
  name: LocaleString
  price: number
}

export interface Line {
  num: number
  eta: number | null
  intercity: boolean
  destinations: Destination[]
  routeName: LocaleString
  price: number
}

export interface Station {
  id: string
  name: LocaleString
}

export const station: Station = {
  id: '1142',
  name: {
    he: 'מרכז הכרמל, חיפה',
    en: 'Carmel Center, Haifa',
    ar: 'مركز الكرمل، حيفا',
  },
}

export const lines: Line[] = [
  {
    num: 2,
    eta: 4,
    intercity: true,
    price: 7.2,
    routeName: {
      he: 'חיפה ↔ נשר',
      en: 'Haifa ↔ Nesher',
      ar: 'حيفا ↔ نشر',
    },
    destinations: [
      { id: 'd1', price: 7.50,  name: { he: 'נשר, מרכז',    en: 'Nesher Center',    ar: 'نشر، المركز'     } },
      { id: 'd2', price: 9.00,  name: { he: 'נשר, הדקל',    en: 'Nesher, HaDekel',  ar: 'نشر، الدقل'      } },
      { id: 'd3', price: 14.50, name: { he: 'כרמיאל, מסוף', en: 'Karmiel Terminal', ar: 'كرميئيل، المحطة' } },
    ],
  },
  {
    num: 59,
    eta: 8,
    intercity: false,
    price: 5.90,
    routeName: {
      he: 'חיפה עירונית',
      en: 'Haifa City Line',
      ar: 'خط حيفا الحضري',
    },
    destinations: [],
  },
  {
    num: 143,
    eta: 11,
    intercity: true,
    price: 19.5,
    routeName: {
      he: 'חיפה ↔ עפולה',
      en: 'Haifa ↔ Afula',
      ar: 'حيفا ↔ عفولة',
    },
    destinations: [
      { id: 'd6', price: 12.50, name: { he: 'יזרעאל, צומת',  en: 'Jezreel Junction', ar: 'مفترق يزرعيل'    } },
      { id: 'd5', price: 17.00, name: { he: 'נצרת, מרכז',    en: 'Nazareth Center',  ar: 'الناصرة، المركز' } },
      { id: 'd4', price: 22.50, name: { he: 'עפולה, מרכזית', en: 'Afula Central',    ar: 'عفولة، المركزية' } },
    ],
  },
  {
    num: 189,
    eta: 13,
    intercity: true,
    price: 24.0,
    routeName: {
      he: 'חיפה ↔ טבריה',
      en: 'Haifa ↔ Tiberias',
      ar: 'حيفا ↔ طبرية',
    },
    destinations: [
      { id: 'd8', price: 20.00, name: { he: 'כינרת, צומת',   en: 'Kinneret Junction', ar: 'مفترق بحيرة كنيرت' } },
      { id: 'd9', price: 24.00, name: { he: 'צמח, צומת',     en: 'Tzemach Junction',  ar: 'مفترق تصيماح'      } },
      { id: 'd7', price: 28.50, name: { he: 'טבריה, מרכזית', en: 'Tiberias Central',  ar: 'طبرية، المركزية'   } },
    ],
  },
  {
    num: 358,
    eta: null,
    intercity: true,
    price: 31.0,
    routeName: {
      he: 'חיפה ↔ תל אביב',
      en: 'Haifa ↔ Tel Aviv',
      ar: 'حيفا ↔ تل أبيب',
    },
    destinations: [
      { id: 'd11', price: 10.50, name: { he: 'קריית אתא',        en: 'Kiryat Ata',       ar: 'كريات آتا'         } },
      { id: 'd10', price: 33.00, name: { he: 'תל אביב, מרכזית', en: 'Tel Aviv Central', ar: 'تل أبيب، المركزية' } },
    ],
  },
]

export const paymentMethods = [
  { id: 'ravkav', icon: '🪪', labelKey: 'payment.ravkav' },
  { id: 'qr', icon: '📱', labelKey: 'payment.qr' },
  { id: 'credit', icon: '💳', labelKey: 'payment.credit' },
  { id: 'wallet', icon: '📲', labelKey: 'payment.wallet' },
] as const

export type PaymentMethodId = typeof paymentMethods[number]['id']

export function formatPrice(price: number): string {
  return price.toFixed(2)
}

export const COUNTDOWN_SECONDS = 300
