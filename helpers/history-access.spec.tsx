import superjson from "superjson";
import { handle as accountHistoryGet } from "../endpoints/account_checks_GET";
import { handle as accountHistorySave } from "../endpoints/account_checks_POST";
import { handle as accountHistoryDelete } from "../endpoints/account_checks_delete_POST";
import { handle as legacyHistoryGet } from "../endpoints/saved_checks_GET";
import { handle as legacyHistorySave } from "../endpoints/saved_checks_POST";
import { handle as legacyHistoryDelete } from "../endpoints/delete_saved_checks_POST";

describe("TrustLens saved-history access guards", () => {
  it("requires an authenticated session to read account history", async () => {
    const response = await accountHistoryGet(new Request("https://example.test/_api/account-checks"));
    expect(response.status).toBe(401);
    expect(response.headers.get("Cache-Control")).toContain("no-store");
  });

  it("requires an authenticated session to save account history", async () => {
    const response = await accountHistorySave(new Request("https://example.test/_api/account-checks", {
      method: "POST",
      body: superjson.stringify({ message: "Sample", risk: "low", summary: "Sample", flags: [], nextSteps: [] }),
    }));
    expect(response.status).toBe(401);
    expect(response.headers.get("Cache-Control")).toContain("no-store");
  });

  it("requires an authenticated session to delete account history", async () => {
    const response = await accountHistoryDelete(new Request("https://example.test/_api/account-checks-delete", { method: "POST" }));
    expect(response.status).toBe(401);
    expect(response.headers.get("Cache-Control")).toContain("no-store");
  });

  it("does not let a legacy browser-owner token substitute for an account session", async () => {
    const response = await accountHistoryGet(new Request("https://example.test/_api/account-checks", {
      headers: { "X-TrustLens-Owner": "a".repeat(64) },
    }));
    expect(response.status).toBe(401);
  });

  it("rejects malformed tokens on the legacy browser-history read route", async () => {
    const response = await legacyHistoryGet(new Request("https://example.test/_api/saved-checks", {
      headers: { "X-TrustLens-Owner": "invalid" },
    }));
    expect(response.status).toBe(400);
    expect(response.headers.get("Cache-Control")).toContain("no-store");
  });

  it("rejects malformed owner tokens before legacy history saves", async () => {
    const response = await legacyHistorySave(new Request("https://example.test/_api/saved-checks", {
      method: "POST",
      body: superjson.stringify({ ownerToken: "bad-token", message: "Sample", risk: "low", summary: "Sample", flags: [], nextSteps: [] }),
    }));
    expect(response.status).toBe(400);
    expect(response.headers.get("Cache-Control")).toContain("no-store");
  });

  it("rejects malformed owner tokens before legacy history deletion", async () => {
    const response = await legacyHistoryDelete(new Request("https://example.test/_api/delete-saved-checks", {
      method: "POST",
      body: superjson.stringify({ ownerToken: "bad-token" }),
    }));
    expect(response.status).toBe(400);
    expect(response.headers.get("Cache-Control")).toContain("no-store");
  });
});