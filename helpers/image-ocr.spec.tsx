import superjson from "superjson";
import { handle } from "../endpoints/image_analyze_POST";

describe("TrustLens screenshot OCR", () => {
  const testEnv = process.env as unknown as Record<string, string | undefined>;
  const previousKey = testEnv.GEMINI_API_KEY;

  afterEach(() => {
    if (previousKey === undefined) delete testEnv.GEMINI_API_KEY;
    else testEnv.GEMINI_API_KEY = previousKey;
  });

  it("sends an explicitly submitted image to Gemini using the server-side key", async () => {
    testEnv.GEMINI_API_KEY = "test-gemini-secret";
    const output = { risk: "medium", category: "phishing", extractedText: "Verify your account now", summary: "The message urges account verification.", flags: ["Urgent verification request"], nextSteps: ["Verify independently"] };
    const fetchSpy = spyOn(globalThis, "fetch").and.resolveTo(new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: JSON.stringify(output) }] } }] }), { status: 200 }));
    const response = await handle(new Request("https://example.test/_api/image_analyze", {
      method: "POST",
      body: superjson.stringify({ imageData: "data:image/jpeg;base64,AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA", language: "English" }),
    }));

    expect(response.status).toBe(200);
    const result = superjson.parse<typeof output & { disclaimer: string }>(await response.text());
    expect(result.extractedText).toBe(output.extractedText);
    expect(result.risk).toBe("medium");
    expect(result.disclaimer).toContain("Google Gemini");
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const request = fetchSpy.calls.mostRecent().args[1] as RequestInit;
    expect(request.signal).toBeTruthy();
    expect(request.signal?.aborted).toBe(false);
    expect((request.headers as Record<string, string>)["x-goog-api-key"]).toBe("test-gemini-secret");
    const body = JSON.parse(String(request.body));
    expect(body.contents[0].parts[0].inlineData.mimeType).toBe("image/jpeg");
    expect(body.contents[0].parts[0].inlineData.data).toBe("AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA");
    expect(body.generationConfig.responseMimeType).toBe("application/json");
    expect(body.generationConfig.responseSchema.required).toContain("extractedText");
    expect(body.systemInstruction.parts[0].text).toContain("English (standard English spelling and phrasing)");
    expect(body.systemInstruction.parts[0].text).toContain("faithfully transcribe the visible source text in its original language and script");
    expect(body.systemInstruction.parts[0].text).toContain("do NOT translate or rewrite");
  });

  it("rejects malformed categories and missing safe next steps", async () => {
    testEnv.GEMINI_API_KEY = "test-gemini-secret";
    const invalid = { risk: "low", category: "guaranteed_safe", extractedText: "Hello", summary: "No clear warning signs.", flags: [], nextSteps: [] };
    spyOn(globalThis, "fetch").and.resolveTo(new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: JSON.stringify(invalid) }] } }] }), { status: 200 }));
    const response = await handle(new Request("https://example.test/_api/image_analyze", {
      method: "POST",
      body: superjson.stringify({ imageData: "data:image/jpeg;base64,AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA", language: "English" }),
    }));
    expect(response.status).toBe(502);
    const result = superjson.parse<{ code: string }>(await response.text());
    expect(result.code).toBe("AI_INVALID_OUTPUT");
  });

  it("fails closed without a server-side key", async () => {
    delete testEnv.GEMINI_API_KEY;
    const fetchSpy = spyOn(globalThis, "fetch");
    const response = await handle(new Request("https://example.test/_api/image_analyze", {
      method: "POST",
      body: superjson.stringify({ imageData: "data:image/jpeg;base64,AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA", language: "English" }),
    }));
    expect(response.status).toBe(503);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("rejects unsupported image data before calling Gemini", async () => {
    testEnv.GEMINI_API_KEY = "test-gemini-secret";
    const fetchSpy = spyOn(globalThis, "fetch");
    const response = await handle(new Request("https://example.test/_api/image_analyze", {
      method: "POST",
      body: superjson.stringify({ imageData: "https://example.invalid/image.png", language: "English" }),
    }));
    expect(response.status).toBe(400);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("rejects images larger than the server-side size limit", async () => {
    testEnv.GEMINI_API_KEY = "test-gemini-secret";
    const fetchSpy = spyOn(globalThis, "fetch");
    const oversized = "data:image/png;base64," + "A".repeat(5_600_000);
    const response = await handle(new Request("https://example.test/_api/image_analyze", {
      method: "POST",
      body: superjson.stringify({ imageData: oversized, language: "English" }),
    }));
    expect(response.status).toBe(400);
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});

