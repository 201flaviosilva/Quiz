import { useTranslation } from "react-i18next";

import type { LocalizedText } from "@/types";
import { getLocalizedText } from "@/utils";

/** Returns a function that renders a `LocalizedText` in the active language. */
export function useLocalizedText() {
  const { i18n } = useTranslation();
  const language = i18n.resolvedLanguage ?? i18n.language;

  return (text: LocalizedText) => getLocalizedText(text, language);
}
