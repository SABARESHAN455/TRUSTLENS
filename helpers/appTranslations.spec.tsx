import { getAppTranslations } from "./appTranslations";

describe("dashboard translations", () => {
  it("provides the core dashboard and result labels in all supported languages", () => {
    for (const language of ["English", "Tamil", "Hindi"] as const) {
      const t = getAppTranslations(language);
      for (const key of [
        "clearAction", "sessionLabel", "highAlertsLabel", "modeLabel",
        "localScan", "unifiedAssessment", "screenshotText", "compareHistory",
        "compareDescription", "parsedHostname", "cannotInspect", "heuristicNone", "heuristicNote", "urlWhitespaceLabel", "urlWhitespaceDetail"
      ] as const) {
        expect(t[key].trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("keeps all supported language dictionaries complete and non-empty", () => {
    const englishKeys = Object.keys(getAppTranslations("English")).sort();
    for (const language of ["Tamil", "Hindi"] as const) {
      const translated = getAppTranslations(language);
      expect(Object.keys(translated).sort()).toEqual(englishKeys);
      for (const key of englishKeys as (keyof typeof translated)[]) {
        expect(translated[key].trim().length).withContext(`${language}.${String(key)}`).toBeGreaterThan(0);
      }
    }
  });
});

