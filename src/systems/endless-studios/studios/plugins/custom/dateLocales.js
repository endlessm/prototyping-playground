import { es, enUS } from 'date-fns/locale'

const locales = {
  es: es,
  en: enUS,
}

export const getDateLocale = (language) => {
  return locales[language] || locales.en
}
