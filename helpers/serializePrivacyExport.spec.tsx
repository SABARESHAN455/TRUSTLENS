import { serializePrivacyExport } from "./serializePrivacyExport";

describe("TrustLens privacy export", () => {
  it("exports only loaded saved-check fields and identifies its scope", () => {
    const result = JSON.parse(serializePrivacyExport([{
      id: "check-1", message: "Example message", risk: "medium", category: "phishing",
      summary: "A cautious summary", flags: ["Urgency"], nextSteps: ["Verify independently"],
      createdAt: "2026-12-03T10:00:00.000Z",
    }], "account", "2026-12-03T11:00:00.000Z"));
    expect(result.format).toBe("trustlens-saved-checks");
    expect(result.scope).toBe("account");
    expect(result.records.length).toBe(1);
    expect(result.records[0].message).toBe("Example message");
    expect(result.records[0].password).toBeUndefined();
    expect(result.records[0].ownerToken).toBeUndefined();
  });

  it("handles empty exports and explains the loaded-record limit", () => {
    const result = JSON.parse(serializePrivacyExport([], "this_browser_token", "fixed-date"));
    expect(result.records).toEqual([]);
    expect(result.scope).toBe("this_browser_token");
    expect(result.note).toContain("up to 50");
  });
});
