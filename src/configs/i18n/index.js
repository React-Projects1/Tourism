// ** I18n Imports
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

// ** Import JSON translations directly
import globalEn from '../../assets/data/locales/en/globalThis.json'
import globalAr from '../../assets/data/locales/ar/globalThis.json'

import menuEn from '../../assets/data/locales/en/menu.json'
import menuAr from '../../assets/data/locales/ar/menu.json'

import servicesEn from '../../assets/data/locales/en/services.json'
import servicesAr from '../../assets/data/locales/ar/services.json'

import accommodationUnitsEn from '../../assets/data/locales/en/accommodationUnits.json'
import accommodationUnitsAr from '../../assets/data/locales/ar/accommodationUnits.json'

import myStoreProfileEn from '../../assets/data/locales/en/myStoreProfile.json'
import myStoreProfileAr from '../../assets/data/locales/ar/myStoreProfile.json'

import productsEn from '../../assets/data/locales/en/products.json'
import productsAr from '../../assets/data/locales/ar/products.json'

import toursEn from '../../assets/data/locales/en/tours.json'
import toursAr from '../../assets/data/locales/ar/tours.json'

import contactEn from '../../assets/data/locales/en/contact.json'
import contactAr from '../../assets/data/locales/ar/contact.json'

import FAQEn from '../../assets/data/locales/en/FAQ.json'
import FAQAr from '../../assets/data/locales/ar/FAQ.json'

import profileEn from '../../assets/data/locales/en/profile.json'
import profileAr from '../../assets/data/locales/ar/profile.json'

import customerServiceEn from '../../assets/data/locales/en/customerService.json'
import customerServiceAr from '../../assets/data/locales/ar/customerService.json'

import rateEn from '../../assets/data/locales/en/rate.json'
import rateAr from '../../assets/data/locales/ar/rate.json'

import bookingEn from '../../assets/data/locales/en/booking.json'
import bookingAr from '../../assets/data/locales/ar/booking.json'

import plansEn from '../../assets/data/locales/en/plans.json'
import plansAr from '../../assets/data/locales/ar/plans.json'

// ** Detect saved language
const savedLanguage = localStorage.getItem('i18nextLng') || 'en'

// ** Initialize i18n
i18n
  .use(initReactI18next)
  .init({
    resources: {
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
    },
    lng: savedLanguage,
    fallbackLng: 'en',
    ns: [
      'global',
      'menu',
      'services',
      'accommodationUnits',
      'myStoreProfile',
      'products',
      'tours',
      'contact',
      'FAQ',
      'profile',
      'customerService',
      'rate',
      'booking',
      'plans'
    ],
    defaultNS: 'global',
    keySeparator: false,
    interpolation: {
      escapeValue: false
    }
  })

// ** Handle RTL/LTR dynamically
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
