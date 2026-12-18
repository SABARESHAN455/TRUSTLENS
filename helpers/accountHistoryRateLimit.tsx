import { createHash } from "node:crypto";
import { sql } from "kysely";
import { db } from "./db";

const WINDOW_MINUTES = 15;
const MAX_READS = 60;
const MUTATION_LIMITS = { save: 30, clear: 5 } as const;

function hashedIpBucket(request: Request, action: string): string {
  // Only trust the platform-provided client IP; never caller-controlled forwarding headers.
  const ip = request.headers.get("x-floot-client-ip")?.trim() || "unknown";
  return `history-${action}:${createHash("sha256").update(ip).digest("hex")}`;
}

/** Hashed, trusted-edge IP bucket for account-history reads. */
export function accountHistoryRateLimitKey(request: Request): string {
  return hashedIpBucket(request, "read");
}

/** Stable, non-reversible bucket for a particular account-history mutation. */
export function accountHistoryMutationRateLimitKey(request: Request, action: keyof typeof MUTATION_LIMITS): string {
  return hashedIpBucket(request, action);
}

/** Atomic database-backed limiter shared across app instances. */
async function allowBucket(bucket: string, maxRequests: number): Promise<boolean> {
  const now = new Date();
  const windowStart = new Date(now.getTime() - WINDOW_MINUTES * 60 * 1000);
  return db.transaction().execute(async (trx) => {
    await sql`SELECT pg_advisory_xact_lock(hashtextextended(${bucket},0))`.execute(trx);
    await trx.deleteFrom("loginAttempts").where("email", "=", bucket).where("attemptedAt", "<", windowStart).execute();
    const countRow = await trx.selectFrom("loginAttempts")
      .select(trx.fn.countAll<number>().as("count"))
      .where("email", "=", bucket)
      .where("success", "=", false)
      .where("attemptedAt", ">=", windowStart)
      .executeTakeFirst();
    if (Number(countRow?.count ?? 0) >= maxRequests) return false;
    await trx.insertInto("loginAttempts").values({ email: bucket, attemptedAt: now, success: false }).execute();
    return true;
  });
}

/** Returns true when a read request may proceed. Bucket data contains only a digest. */
export async function allowAccountHistoryRead(request: Request): Promise<boolean> {
  return allowBucket(accountHistoryRateLimitKey(request), MAX_READS);
}

/** Limit history saves and destructive clears independently per trusted IP. */
export async function allowAccountHistoryMutation(request: Request, action: keyof typeof MUTATION_LIMITS): Promise<boolean> {
  return allowBucket(accountHistoryMutationRateLimitKey(request, action), MUTATION_LIMITS[action]);
}
