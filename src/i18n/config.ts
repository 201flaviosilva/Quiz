import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";

import type { LocalizedText } from "@/types";
import { en, pt } from "./locales";

const resources = {
  en: { translation: en },
  pt: { translation: pt },
};

export const FALLBACK_LANGUAGE: keyof LocalizedText = "en";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",

    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
    },

    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;

export enum Languages {
  PT = "pt",
  EN = "en",
}
