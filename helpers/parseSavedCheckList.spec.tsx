import { parseSavedCheckList } from "./parseSavedCheckList";

describe("parseSavedCheckList", () => {
  it("reads native JSONB arrays", () => {
    expect(parseSavedCheckList([" First flag ", "Second flag", 3, ""])).toEqual([
      "First flag",
      "Second flag",
    ]);
  });

  it("continues to read legacy JSON-encoded arrays", () => {
    expect(parseSavedCheckList('["Legacy flag","Another flag"]')).toEqual([
      "Legacy flag",
      "Another flag",
    ]);
  });

  it("rejects malformed or non-list values and applies a limit", () => {
    expect(parseSavedCheckList("not-json")).toEqual([]);
    expect(parseSavedCheckList({ value: "not a list" })).toEqual([]);
    expect(parseSavedCheckList(["a", "b", "c"], 2)).toEqual(["a", "b"]);
  });
});