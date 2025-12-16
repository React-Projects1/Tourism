// ** I18n Imports
import i18n from 'i18next'
import Backend from 'i18next-http-backend'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

// ** Languages Imports

const globalAr = new URL('../../assets/data/locales/ar/global.json', import.meta.url).href
const globalEn = new URL('../../assets/data/locales/en/global.json', import.meta.url).href

const menuEn = new URL('../../assets/data/locales/en/menu.json', import.meta.url).href
const menuAr = new URL('../../assets/data/locales/ar/menu.json', import.meta.url).href

const servicesEn = new URL('../../assets/data/locales/en/services.json', import.meta.url).href
const servicesAr = new URL('../../assets/data/locales/ar/services.json', import.meta.url).href

const accommodationUnitsAr = new URL('../../assets/data/locales/ar/accommodationUnits.json', import.meta.url).href
const accommodationUnitsEn = new URL('../../assets/data/locales/en/accommodationUnits.json', import.meta.url).href

const myStoreProfileEn = new URL('../../assets/data/locales/en/myStoreProfile.json', import.meta.url).href
const myStoreProfileAr = new URL('../../assets/data/locales/ar/myStoreProfile.json', import.meta.url).href

const productsEn = new URL('../../assets/data/locales/en/products.json', import.meta.url).href
const productsAr = new URL('../../assets/data/locales/ar/products.json', import.meta.url).href

const toursEn = new URL('../../assets/data/locales/en/tours.json', import.meta.url).href
const toursAr = new URL('../../assets/data/locales/ar/tours.json', import.meta.url).href

const contactEn = new URL('../../assets/data/locales/en/contact.json', import.meta.url).href
const contactAr = new URL('../../assets/data/locales/ar/contact.json', import.meta.url).href

const FAQEn = new URL('../../assets/data/locales/en/FAQ.json', import.meta.url).href
const FAQAr = new URL('../../assets/data/locales/ar/FAQ.json', import.meta.url).href

const profileEn = new URL('../../assets/data/locales/en/profile.json', import.meta.url).href
const profileAr = new URL('../../assets/data/locales/ar/profile.json', import.meta.url).href

const customerServiceEn = new URL('../../assets/data/locales/en/customerService.json', import.meta.url).href
const customerServiceAr = new URL('../../assets/data/locales/ar/customerService.json', import.meta.url).href

const rateEn = new URL('../../assets/data/locales/en/rate.json', import.meta.url).href
const rateAr = new URL('../../assets/data/locales/ar/rate.json', import.meta.url).href

const bookingEn = new URL('../../assets/data/locales/en/booking.json', import.meta.url).href
const bookingAr = new URL('../../assets/data/locales/ar/booking.json', import.meta.url).href

const plansEn = new URL('../../assets/data/locales/en/plans.json', import.meta.url).href
const plansAr = new URL('../../assets/data/locales/ar/plans.json', import.meta.url).href

const languages = {
  en: {
    global: globalEn,
    menu: menuEn,
    services: servicesEn,
    accommodationUnits: accommodationUnitsEn,
    myStoreProfile: myStoreProfileEn,
    products: productsEn,
    tours: toursEn,
    contact: contactEn,
    FAQ: FAQEn,
    profile: profileEn,
    customerService: customerServiceEn,
    rate: rateEn,
    booking: bookingEn,
    plans: plansEn,
  },
  ar: {
    global: globalAr,
    menu: menuAr,
    services: servicesAr,
    accommodationUnits: accommodationUnitsAr,
    myStoreProfile: myStoreProfileAr,
    products: productsAr,
    tours: toursAr,
    contact: contactAr,
    FAQ: FAQAr,
    profile: profileAr,
    customerService: customerServiceAr,
    rate: rateAr,
    booking: bookingAr,
    plans: plansAr,
  }
}

i18n

  // Enables the i18next backend
  .use(Backend)


  // Enable automatic language detection
  .use(LanguageDetector)

  // Enables the hook initialization module
  .use(initReactI18next)
  .init({
    lng: 'en',
    fallbackLng: 'en',
    ns: ['global', 'menu', 'services', 'accommodationUnits', 'myStoreProfile', 'products', 'tours', 'contact', 'FAQ', 'profile', 'customerService', 'rate', 'booking', 'plans'],
    defaultNS: 'global',
    debug: false,
    keySeparator: false,
    detection: {
      order: ['localStorage', 'cookie', 'navigator'],
      caches: ['localStorage']
    },
    backend: {
      loadPath: (lng, ns) => languages[lng][ns]
    },
    react: {
      useSuspense: false
    },
    interpolation: {
      escapeValue: false,
      formatSeparator: ','
    }
  })

i18n.on('languageChanged', (lng) => {
  if (lng === 'ar') {
    document.documentElement.setAttribute('dir', 'rtl')
    document.documentElement.setAttribute('lang', 'ar')
  } else {
    document.documentElement.setAttribute('dir', 'ltr')
    document.documentElement.setAttribute('lang', 'en')
  }
})

export default i18n


