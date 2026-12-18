import { filterSavedChecks } from "./filterSavedChecks";

describe("filterSavedChecks", () => {
  const records = [
    { id: "1", message: "Urgent bank alert", summary: "Check independently", category: "impersonation", flags: ["Pressure"], risk: "high" as const, nextSteps: ["Call the official number"] },
    { id: "2", message: "Ordinary reminder", summary: "No payment requested", category: "other", flags: ["No urgency"], risk: "low" as const, nextSteps: [] },
  ];
  it("searches case-insensitively across message details and next steps", () => {
    expect(filterSavedChecks(records, "  OFFICIAL number ", "all").map(x => x.id)).toEqual(["1"]);
    expect(filterSavedChecks(records, "pressure", "all").map(x => x.id)).toEqual(["1"]);
  });
  it("filters by risk and combines risk with search", () => {
    expect(filterSavedChecks(records, "", "low").map(x => x.id)).toEqual(["2"]);
    expect(filterSavedChecks(records, "bank", "low")).toEqual([]);
  });
  it("returns all records for an empty query and all-risk filter", () => {
    expect(filterSavedChecks(records, "   ", "all")).toEqual(records);
  });
});
