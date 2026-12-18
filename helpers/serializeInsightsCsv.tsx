export type InsightsCsvRecord = {
  createdAt: string;
  risk: string;
  category?: string | null;
  message: string;
  summary: string;
  flags: string[];
};

function safeSpreadsheetCell(value: unknown): string {
  const text = String(value ?? "");
  // Quoted CSV cells alone do not stop spreadsheet formula evaluation.
  // Prefix risky leading characters with an apostrophe before CSV quoting.
  return /^[\t\r\n]|^[ \t\r\n]*[=+\-@]/.test(text) ? "'" + text : text;
}

function quoteCsvCell(value: unknown): string {
  return '"' + safeSpreadsheetCell(value).replace(/"/g, '""') + '"';
}

export function serializeInsightsCsv(
  records: InsightsCsvRecord[],
  labelFor: (category?: string | null) => string,
): string {
  const fields = ["Date", "Risk", "Category", "Message", "Summary", "Warning signs"];
  const rows = records.map(item => [
    item.createdAt,
    item.risk,
    labelFor(item.category),
    item.message,
    item.summary,
    item.flags.join("; "),
  ]);
  const csv = [fields, ...rows].map(row => row.map(quoteCsvCell).join(",")).join("\r\n");
  return "\uFEFF" + csv;
}
