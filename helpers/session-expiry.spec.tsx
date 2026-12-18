import { SessionExpirationSeconds, CleanupProbability, getServerSessionOrThrow, NotAuthenticatedError } from "./getSetServerSession";

describe("TrustLens session expiry policy", () => {
  it("uses a seven-day shared expiration policy and probabilistic cleanup", () => {
    expect(SessionExpirationSeconds).toBe(7 * 24 * 60 * 60);
    expect(CleanupProbability).toBeGreaterThan(0);
    expect(CleanupProbability).toBeLessThanOrEqual(1);
  });

  it("rejects missing and malformed session cookies", async () => {
    await expectAsync(getServerSessionOrThrow(new Request("https://example.test"))).toBeRejectedWith(jasmine.any(NotAuthenticatedError));
    await expectAsync(getServerSessionOrThrow(new Request("https://example.test", {
      headers: { cookie: "floot_built_app_session=%E0%A4%A" },
    }))).toBeRejectedWith(jasmine.any(NotAuthenticatedError));
  });
});

