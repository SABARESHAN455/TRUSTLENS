import superjson from "superjson";
import { handle as registerHandle } from "../endpoints/auth/register_with_password_POST";
import { handle as resetHandle } from "../endpoints/auth/reset_password_POST";
import { getServerSessionOrThrow, NotAuthenticatedError } from "../helpers/getSetServerSession";

describe("TrustLens authentication error responses", () => {
  it("does not expose registration validation or server details", async () => {
    const response = await registerHandle(new Request("https://example.test/_api/auth/register", {
      method: "POST", body: superjson.stringify({ email: "invalid", password: "short", displayName: "" }),
    }));
    expect(response.status).toBe(400);
    const result = superjson.parse<{ message: string }>(await response.text());
    expect(result.message).toBe("Registration failed. Please try again.");
  });

  it("does not expose password-reset validation or server details", async () => {
    const response = await resetHandle(new Request("https://example.test/_api/auth/reset", {
      method: "POST", body: superjson.stringify({ email: "invalid", code: "", newPassword: "short" }),
    }));
    expect(response.status).toBe(400);
    const result = superjson.parse<{ message: string }>(await response.text());
    expect(result.message).toBe("Could not reset the password. Check the details and try again.");
  });

  it("fails closed when a session cookie contains malformed encoding", async () => {
    await expectAsync(getServerSessionOrThrow(new Request("https://example.test", {
      headers: { cookie: "floot_built_app_session=%E0%A4%A" },
    }))).toBeRejectedWith(jasmine.any(NotAuthenticatedError));
  });
});
