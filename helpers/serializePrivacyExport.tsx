export type PrivacyExportRecord = {
  id: string;
  message: string;
  risk: "low" | "medium" | "high";
  category: string;
  summary: string;
  flags: string[];
  nextSteps: string[];
  createdAt: string;
};

/** Builds a portable export from records already loaded and authorised in the UI. */
export function serializePrivacyExport(records: PrivacyExportRecord[], scope: "account" | "this_browser_token", exportedAt = new Date().toISOString()) {
  return JSON.stringify({
    format: "trustlens-saved-checks",
    formatVersion: 1,
    scope,
    exportedAt,
    note: "This export contains only the saved records currently loaded in TrustLens (up to 50). It does not include unsaved session checks, passwords, authentication tokens, or provider-side records.",
    records: records.map(record => ({
      id: record.id, message: record.message, risk: record.risk, category: record.category,
      summary: record.summary, flags: [...record.flags], nextSteps: [...record.nextSteps], createdAt: record.createdAt,
    })),
  }, null, 2);
}
