import { getAnalysisLanguageInstruction } from "./analysisLanguage";

describe("AI analysis language instructions", () => {
  it("requires Tamil explanations in Tamil script", () => {
    const prompt = getAnalysisLanguageInstruction("Tamil");
    expect(prompt).toContain("Tamil, written in Tamil script");
    expect(prompt).toContain("entirely");
    expect(prompt).toContain("machine-readable risk and category identifiers exactly in English");
  });

  it("requires Hindi explanations in Devanagari script", () => {
    expect(getAnalysisLanguageInstruction("Hindi")).toContain("Hindi, written in Devanagari script");
  });

  it("keeps English explanations in English", () => {
    expect(getAnalysisLanguageInstruction("English")).toContain("English (standard English spelling and phrasing)");
  });

  it("preserves screenshot OCR verbatim in the source language", () => {
    const prompt = getAnalysisLanguageInstruction("Tamil", true);
    expect(prompt).toContain("faithfully transcribe the visible source text in its original language and script");
    expect(prompt).toContain("do NOT translate or rewrite");
    expect(prompt).toContain("[unclear]");
  });
});

