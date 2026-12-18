import { getAuthTranslations } from "./authTranslations";

describe("authentication translations", () => {
  it("provides translated labels and safe fallback messages in all supported languages", () => {
    for (const language of ["English", "Tamil", "Hindi"] as const) {
      const t = getAuthTranslations(language);
      expect(t.email.length).toBeGreaterThan(0);
      expect(t.password.length).toBeGreaterThan(0);
      expect(t.genericLoginError.length).toBeGreaterThan(0);
      expect(t.genericRegisterError.length).toBeGreaterThan(0);
      expect(t.passwordCodeRequired.length).toBeGreaterThan(0);
      expect(t.passwordMinLength.length).toBeGreaterThan(0);
      expect(t.passwordRepeatRequired.length).toBeGreaterThan(0);
      expect(t.resetSent.length).toBeGreaterThan(0);
      expect(t.resetCodeExpiry.length).toBeGreaterThan(0);
    }
    expect(getAuthTranslations("Tamil").email).toBe("மின்னஞ்சல்");
    expect(getAuthTranslations("Hindi").email).toBe("ईमेल");
  });
});
