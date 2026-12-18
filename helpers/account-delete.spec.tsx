import { schema } from "../endpoints/account_delete_POST.schema";
import { handle } from "../endpoints/account_delete_POST";

describe("TrustLens account deletion", () => {
  it("requires a non-empty bounded current password", () => {
    expect(schema.parse({ password: "valid password" }).password).toBe("valid password");
    expect(() => schema.parse({ password: "" })).toThrow();
    expect(() => schema.parse({ password: "x".repeat(129) })).toThrow();
  });

  it("rejects deletion without an authenticated session and applies security headers", async () => {
    const response = await handle(new Request("https://example.test/_api/account-delete", { method: "POST", body: "{}" }));
    expect(response.status).toBe(401);
    expect(response.headers.get("Cache-Control")).toContain("no-store");
    expect(response.headers.get("Pragma")).toBe("no-cache");
    expect(response.headers.get("X-Content-Type-Options")).toBe("nosniff");
    expect(response.headers.get("Referrer-Policy")).toBe("no-referrer");
    expect(response.headers.get("X-Frame-Options")).toBe("DENY");
  });
});

