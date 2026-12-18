import type { AppLanguage } from "./appTranslations";

/**
 * Keeps human-readable AI guidance in the selected UI language while preserving
 * screenshot OCR as a faithful transcription of the source message.
 */
export function getAnalysisLanguageInstruction(language: AppLanguage, includeOcr = false): string {
  const target = {
    English: "English (standard English spelling and phrasing)",
    Tamil: "Tamil, written in Tamil script (தமிழ் எழுத்துமுறை)",
    Hindi: "Hindi, written in Devanagari script (देवनागरी लिपि)",
  }[language];

  const humanFields = includeOcr
    ? "summary, flags, and nextSteps"
    : "summary, flags, and nextSteps";

  return `LANGUAGE REQUIREMENT: Write every user-facing explanation field (${humanFields}) entirely in ${target}. This requirement is mandatory even when the supplied message uses another language. Do not mix English into these explanation fields except for unavoidable proper nouns or short technical terms, and do not transliterate instead of using the requested script. Keep the machine-readable risk and category identifiers exactly in English. ${includeOcr ? "For extractedText, do NOT translate or rewrite: faithfully transcribe the visible source text in its original language and script, preserving mixed-language wording where readable. If text is unclear, mark only the uncertain portion as [unclear] rather than guessing." : ""} If you cannot confidently express an explanation in the requested language, use a short, cautious sentence in that language rather than switching languages.`;
}

