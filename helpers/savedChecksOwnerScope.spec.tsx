import { applySavedChecksOwnerScope } from "./savedChecksOwnerScope";

describe("account saved-check ownership scope", () => {
  it("adds an equality filter for the authenticated user's ID", () => {
    const calls: unknown[][] = [];
    const query = {
      where: (...args: unknown[]) => {
        calls.push(args);
        return query;
      },
    };
    applySavedChecksOwnerScope(query, 42);
    expect(calls).toEqual([["userId", "=", 42]]);
  });

  it("uses a different owner ID when a different account is supplied", () => {
    const calls: unknown[][] = [];
    const query = {
      where: (...args: unknown[]) => {
        calls.push(args);
        return query;
      },
    };
    applySavedChecksOwnerScope(query, 7);
    expect(calls).toEqual([["userId", "=", 7]]);
  });
});
