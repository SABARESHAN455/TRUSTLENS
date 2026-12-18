import { getSectionTranslations } from "./sectionTranslations";

describe("history and privacy translations", () => {
  it("provides non-empty labels and privacy explanations in all languages", () => {
    for (const language of ["English", "Tamil", "Hindi"] as const) {
      const t = getSectionTranslations(language);
      for (const key of ["historyTitle","historyAccent","search","deleteAll","deleteOne","confirmDeleteOne","deletedOne","noSaved","aiOriginalNotice","privacyTitle","analysisText","noFetchText","screenshotText","deleteLocal"] as const) {
        expect(t[key].trim().length).toBeGreaterThan(0);
      }
    }
  });
});

