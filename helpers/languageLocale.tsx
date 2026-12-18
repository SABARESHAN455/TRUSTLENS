import type { AppLanguage } from "./appTranslations";

const localeByLanguage: Record<AppLanguage, string> = {
  English: "en",
  Tamil: "ta",
  Hindi: "hi",
};

export function getDocumentLocale(language: AppLanguage): string {
  return localeByLanguage[language];
}
