import { schema } from "../endpoints/account_checks_POST.schema";

describe("TrustLens account-history payload validation", () => {
  const valid = {
    message: "Suspicious message",
    risk: "medium" as const,
    summary: "Review independently",
    flags: ["Urgency"],
    nextSteps: ["Use an official channel"],
  };

  it("accepts a bounded, correctly shaped history record", () => {
    expect(schema.parse(valid).message).toBe(valid.message);
  });

  it("rejects empty and oversized messages", () => {
    expect(() => schema.parse({ ...valid, message: "" })).toThrow();
    expect(() => schema.parse({ ...valid, message: "x".repeat(8001) })).toThrow();
  });

  it("rejects unknown risk values and excessive warning flags", () => {
    expect(() => schema.parse({ ...valid, risk: "certain" })).toThrow();
    expect(() => schema.parse({ ...valid, flags: Array(13).fill("flag") })).toThrow();
  });

  it("rejects oversized individual flags and recommendations", () => {
    expect(() => schema.parse({ ...valid, flags: ["x".repeat(251)] })).toThrow();
    expect(() => schema.parse({ ...valid, nextSteps: ["x".repeat(501)] })).toThrow();
  });
});
