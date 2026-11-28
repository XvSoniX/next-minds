import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import faTranslation from './locales/fa.json';
import enTranslation from './locales/en.json';

const resources = {
  fa: { translation: faTranslation },
  en: { translation: enTranslation },
};

// Check path first, then localStorage, fallback to 'fa'
const getInitialLanguage = (): string => {
  const path = window.location.pathname;
  if (path.startsWith('/en')) return 'en';
  if (path.startsWith('/fa')) return 'fa';
  const saved = localStorage.getItem('nm_lang');
  if (saved === 'en' || saved === 'fa') return saved;
  return 'fa';
};

const initialLang = getInitialLanguage();

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: initialLang,
    fallbackLng: 'fa',
    interpolation: {
      escapeValue: false,
    },
  });

// Apply document direction and lang attribute
export const applyLanguageDirection = (lang: string) => {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
  localStorage.setItem('nm_lang', lang);
};

applyLanguageDirection(initialLang);

i18n.on('languageChanged', (lang) => {
  applyLanguageDirection(lang);
});

export default i18n;
