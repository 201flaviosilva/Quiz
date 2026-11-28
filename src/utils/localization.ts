import { FALLBACK_LANGUAGE } from "@/i18n";
import type { LocalizedText } from "@/types";

/**
 * Picks the text for a language code such as "pt", "pt-PT" or "en-US",
 * falling back to English when the language is not supported.
 */
export function getLocalizedText(
  text: LocalizedText,
  language: string,
): string {
  const baseLanguage = language.split("-")[0].toLowerCase();

  return Object.hasOwn(text, baseLanguage)
    ? text[baseLanguage as keyof LocalizedText]
    : text[FALLBACK_LANGUAGE];
}
