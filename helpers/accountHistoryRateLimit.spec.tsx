import { accountHistoryMutationRateLimitKey, accountHistoryRateLimitKey } from "./accountHistoryRateLimit";

describe("account-history read rate-limit buckets", () => {
  it("uses a stable digest for the trusted IP header", () => {
    const request = (ip: string) => new Request("https://example.test", { headers: { "x-floot-client-ip": ip } });
    expect(accountHistoryRateLimitKey(request("192.0.2.10"))).toBe(accountHistoryRateLimitKey(request("192.0.2.10")));
    expect(accountHistoryRateLimitKey(request("192.0.2.10"))).not.toBe(accountHistoryRateLimitKey(request("192.0.2.11")));
    expect(accountHistoryRateLimitKey(request("192.0.2.10"))).not.toContain("192.0.2.10");
  });

  it("ignores caller-controlled forwarded headers and uses a fallback when trusted IP is absent", () => {
    const request = new Request("https://example.test", { headers: { "x-forwarded-for": "198.51.100.1" } });
    const another = new Request("https://example.test", { headers: { "x-forwarded-for": "198.51.100.2" } });
    expect(accountHistoryRateLimitKey(request)).toBe(accountHistoryRateLimitKey(another));
  });

  it("creates separate hashed buckets for save and clear mutations", () => {
    const request = new Request("https://example.test", { headers: { "x-floot-client-ip": "192.0.2.44" } });
    const saveKey = accountHistoryMutationRateLimitKey(request, "save");
    const clearKey = accountHistoryMutationRateLimitKey(request, "clear");
    expect(saveKey).not.toBe(clearKey);
    expect(saveKey).not.toContain("192.0.2.44");
    expect(clearKey).not.toContain("192.0.2.44");
    expect(saveKey).toBe(accountHistoryMutationRateLimitKey(request, "save"));
  });
});
