import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import Backend from "i18next-http-backend";

// Import translations as JSON modules
import enTranslation from "./locales/en.json";
import hiTranslation from "./locales/hi.json";
import esTranslation from "./locales/es.json";

i18n
  .use(Backend) // Load translations from files
  .use(LanguageDetector) // Detect user language
  .use(initReactI18next) // Bind i18next to React
  .init({
    fallbackLng: "en", // Default language
    debug: true,
    interpolation: { escapeValue: false },
    resources: {
      en: { translation: enTranslation },
      hi: { translation: hiTranslation },
      es: { translation: esTranslation },
    },
  });

export default i18n;
