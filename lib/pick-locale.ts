import { LocalizedText } from "@/data/types";

/**
 * Resolves a LocalizedText object to a string for the given locale.
 * Falls back to "ru" if locale is not "kz".
 */
export function pickLocale(text: LocalizedText, locale: string): string {
  return locale === "kz" ? text.kz : text.ru;
}
