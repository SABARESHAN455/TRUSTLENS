/** Safely reads JSONB string-list values, including legacy JSON-encoded rows. */
export function parseSavedCheckList(value: unknown, maxItems = 12): string[] {
  let candidate = value;

  // Older versions wrote JSON.stringify(array) into JSONB, producing a JSON string.
  if (typeof candidate === "string") {
    try {
      candidate = JSON.parse(candidate);
    } catch {
      return [];
    }
  }

  if (!Array.isArray(candidate)) return [];

  return candidate
    .filter((item): item is string => typeof item === "string" && item.trim().length > 0)
    .slice(0, maxItems)
    .map(item => item.trim());
}
