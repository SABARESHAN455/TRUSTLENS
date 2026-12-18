import { registrationRateLimitKey } from "./registrationRateLimit";

describe("TrustLens signup rate-limit key", () => {
  it("creates a stable bucket without storing the raw address", () => {
    const request = new Request("https://example.test", { headers: { "x-floot-client-ip": "192.0.2.10" } });
    const key = registrationRateLimitKey(request);
    expect(key).toBe(registrationRateLimitKey(request));
    expect(key).not.toContain("192.0.2.10");
    expect(key).toMatch(/^signup:[a-f0-9]{64}$/);
  });

  it("uses a shared fallback bucket when the trusted edge header is missing", () => {
    const request = new Request("https://example.test");
    expect(registrationRateLimitKey(request)).toBe(registrationRateLimitKey(new Request("https://example.test")));
    expect(registrationRateLimitKey(request)).not.toContain("unknown");
  });

  it("does not trust caller-supplied forwarding headers", () => {
    const request = new Request("https://example.test", { headers: { "x-forwarded-for": "192.0.2.10" } });
    expect(registrationRateLimitKey(request)).toBe(registrationRateLimitKey(new Request("https://example.test")));
  });

  it("groups IPv6 addresses within the same /64", () => {
    const first = registrationRateLimitKey(new Request("https://example.test", { headers: { "x-floot-client-ip": "2001:db8:abcd:1234::1" } }));
    const second = registrationRateLimitKey(new Request("https://example.test", { headers: { "x-floot-client-ip": "2001:db8:abcd:1234::2" } }));
    const otherPrefix = registrationRateLimitKey(new Request("https://example.test", { headers: { "x-floot-client-ip": "2001:db8:abcd:1235::1" } }));
    expect(first).toBe(second);
    expect(first).not.toBe(otherPrefix);
  });
});
