import { getRouteTranslations } from "./routeTranslations";

describe("getRouteTranslations", () => {
  it("provides complete account and sign-in copy for each supported language", () => {
    for (const language of ["English", "Tamil", "Hindi"] as const) {
      const result = getRouteTranslations(language);
      expect(result.account.length).toBeGreaterThan(0);
      expect(result.deletePermanent.length).toBeGreaterThan(0);
      expect(result.welcome.length).toBeGreaterThan(0);
      expect(result.language.length).toBeGreaterThan(0);
    }
    expect(getRouteTranslations("Tamil").account).toBe("உங்கள் கணக்கு");
    expect(getRouteTranslations("Hindi").account).toBe("आपका खाता");
  });
});
