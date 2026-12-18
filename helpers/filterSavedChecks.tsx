export type SavedCheckRisk = "low" | "medium" | "high";
export type SavedCheckFilterRecord = { message: string; summary: string; category: string; flags: string[]; risk: SavedCheckRisk; nextSteps?: string[] };

export function filterSavedChecks<T extends SavedCheckFilterRecord>(records: T[], query: string, risk: "all" | SavedCheckRisk): T[] {
  const needle = query.trim().toLowerCase();
  return records.filter(record => {
    if (risk !== "all" && record.risk !== risk) return false;
    if (!needle) return true;
    const searchable = [record.message, record.summary, record.category, ...record.flags, ...(record.nextSteps ?? [])].join(" ").toLowerCase();
    return searchable.includes(needle);
  });
}
