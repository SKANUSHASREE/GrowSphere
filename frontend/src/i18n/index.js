import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en.json";
import ta from "./locales/ta.json";
import hi from "./locales/hi.json";
import te from "./locales/te.json";

const savedLanguage = localStorage.getItem("language") || "en";

i18n
.use(initReactI18next)
.init({
  resources: {
    en: {
      translation: en,
    },
    ta: {
      translation: ta,
    },
    hi: {
      translation: hi,
    },
    te: {
      translation: te,
    },
  },

  lng: savedLanguage,

  fallbackLng: "en",

  interpolation: {
    escapeValue: false,
  },
});

export default i18n;