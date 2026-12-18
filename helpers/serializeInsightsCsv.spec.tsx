import { serializeInsightsCsv } from "./serializeInsightsCsv";

describe("serializeInsightsCsv", () => {
  const labelFor = (category?: string | null) => category || "Not recorded";

  it("includes the UTF-8 BOM, headers, and ordinary record fields", () => {
    const csv = serializeInsightsCsv([{
      createdAt: "2026-12-01T10:00:00Z",
      risk: "high",
      category: "phishing",
      message: "Check your account",
      summary: "Suspicious request",
      flags: ["Urgency", "Link"],
    }], labelFor);
    expect(csv.startsWith("\uFEFF")).toBeTrue();
    expect(csv).toContain('"Date","Risk","Category","Message","Summary","Warning signs"');
    expect(csv).toContain('"phishing","Check your account","Suspicious request","Urgency; Link"');
  });

  it("quotes commas, quotes, and line breaks correctly", () => {
    const csv = serializeInsightsCsv([{
      createdAt: "2026-12-01",
      risk: "medium",
      category: null,
      message: 'Say "hello", then pause\nplease',
      summary: "One line",
      flags: [],
    }], labelFor);
    expect(csv).toContain('"Not recorded"');
    expect(csv).toContain('"Say ""hello"", then pause\nplease"');
  });

  it("neutralizes spreadsheet formula-leading content", () => {
    const csv = serializeInsightsCsv([{
      createdAt: "2026-12-01",
      risk: "low",
      category: "other",
      message: "  =HYPERLINK(\"https://example.invalid\",\"open\")",
      summary: "+SUM(A1:A2)",
      flags: ["@command", "-1+2"],
    }], labelFor);
    expect(csv).toContain(`"'  =HYPERLINK(""https://example.invalid"",""open"")"`);
    expect(csv).toContain(`"'+SUM(A1:A2)"`);
    expect(csv).toContain(`"'@command; -1+2"`);
  });
});