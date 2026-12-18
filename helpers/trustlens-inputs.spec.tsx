import { schema as messageSchema } from "../endpoints/analyze_POST.schema";
import { schema as imageSchema } from "../endpoints/image_analyze_POST.schema";
import { schema as savedSchema } from "../endpoints/saved_checks_POST.schema";
import { schema as registerSchema } from "../endpoints/auth/register_with_password_POST.schema";

describe("TrustLens input validation", () => {
  it("accepts a bounded message and supported language", () => {
    expect(messageSchema.parse({ message: "A suspicious message", language: "Tamil" }).language).toBe("Tamil");
  });
  it("rejects too-short, oversized, and unsupported-language messages", () => {
    expect(() => messageSchema.parse({ message: "abc" })).toThrow();
    expect(() => messageSchema.parse({ message: "x".repeat(8001) })).toThrow();
    expect(() => messageSchema.parse({ message: "A suspicious message", language: "French" })).toThrow();
  });
  it("accepts supported image data and rejects unsupported or remote images", () => {
    expect(imageSchema.parse({ imageData: "data:image/jpeg;base64,AA==", language: "Hindi" }).language).toBe("Hindi");
    expect(() => imageSchema.parse({ imageData: "data:image/gif;base64,AA==" })).toThrow();
    expect(() => imageSchema.parse({ imageData: "https://example.com/image.png" })).toThrow();
  });
  it("rejects oversized image data", () => {
    expect(() => imageSchema.parse({ imageData: "data:image/jpeg;base64," + "A".repeat(5_500_001) })).toThrow();
  });
  it("validates saved-history token, risk, and message bounds", () => {
    const valid = { ownerToken: "a".repeat(64), message: "Example message", risk: "medium" as const, summary: "Summary", flags: ["Flag"], nextSteps: ["Verify independently"] };
    expect(savedSchema.parse(valid).ownerToken).toBe(valid.ownerToken);
    expect(() => savedSchema.parse({ ...valid, ownerToken: "short" })).toThrow();
    expect(() => savedSchema.parse({ ...valid, risk: "critical" })).toThrow();
    expect(() => savedSchema.parse({ ...valid, message: "x".repeat(8001) })).toThrow();
  });
  it("bounds and normalizes signup fields", () => {
    const input = registerSchema.parse({ email: "  USER@example.com  ", password: "12345678", displayName: "  User  " });
    expect(input.email).toBe("USER@example.com");
    expect(input.displayName).toBe("User");
    expect(() => registerSchema.parse({ email: "user@example.com", password: "x".repeat(129), displayName: "User" })).toThrow();
    expect(() => registerSchema.parse({ email: "user@example.com", password: "12345678", displayName: "x".repeat(81) })).toThrow();
  });
});