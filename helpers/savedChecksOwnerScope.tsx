/**
 * Keep account-history reads and deletes explicitly scoped to the signed-in
 * user's database ID. This helper is intentionally small and independently
 * testable; it does not replace live database isolation testing.
 */
export function applySavedChecksOwnerScope<T>(
  query: T,
  userId: number,
) {
  // Kysely's where overloads are complex; this narrow helper delegates to the
  // builder without constructing or interpreting query data.
  return (query as unknown as { where: (column: string, operator: string, value: number) => T }).where(
    "userId",
    "=",
    userId,
  );
}
