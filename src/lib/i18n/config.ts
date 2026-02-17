import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { DEFAULT_LANGUAGE } from "@/lib/constants";

// Import translation files
import authEn from "@/locales/en/auth.json";
import authAr from "@/locales/ar/auth.json";
import commonEn from "@/locales/en/common.json";
import commonAr from "@/locales/ar/common.json";
import storeEn from "@/locales/en/store.json";
import storeAr from "@/locales/ar/store.json";

// Configure i18next
i18n
  .use(LanguageDetector) // Detect user language
  .use(initReactI18next) // Pass i18n instance to react-i18next
  .init({
    resources: {
      en: {
        common: commonEn,
        auth: authEn,
        store: storeEn,
      },
      ar: {
        common: commonAr,
        auth: authAr,
        store: storeAr,
      },
    },
    fallbackLng: DEFAULT_LANGUAGE,
    defaultNS: "common",
    ns: ["common", "auth", "store"],
    interpolation: {
      escapeValue: false, // React already escapes values
    },
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
      lookupLocalStorage: "language",
    },
  });

// Function to update HTML direction and language
const updateHTMLAttributes = (lng: string) => {
  const dir = lng === "ar" ? "rtl" : "ltr";
  document.documentElement.dir = dir;
  document.documentElement.lang = lng;
};

// Set initial direction and language on page load
updateHTMLAttributes(i18n.language);

// Update HTML direction based on language changes
i18n.on("languageChanged", updateHTMLAttributes);

export default i18n;
