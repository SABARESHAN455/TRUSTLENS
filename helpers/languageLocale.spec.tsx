import { getDocumentLocale } from "./languageLocale";

describe("getDocumentLocale", () => {
  it("maps every supported application language to its BCP 47 base tag", () => {
    expect(getDocumentLocale("English")).toBe("en");
    expect(getDocumentLocale("Tamil")).toBe("ta");
    expect(getDocumentLocale("Hindi")).toBe("hi");
  });
});
