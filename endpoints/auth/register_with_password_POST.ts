import { db } from "../../helpers/db";
import { sql } from "kysely";
import { schema } from "./register_with_password_POST.schema";
import { randomBytes } from "crypto";
import {
  setServerSession,
  SessionExpirationSeconds,
} from "../../helpers/getSetServerSession";
import { generatePasswordHash } from "../../helpers/generatePasswordHash";
import { registrationRateLimitKey } from "../../helpers/registrationRateLimit";
import superjson from "superjson";

const respond = (body: unknown, status = 200) => new Response(superjson.stringify(body), {
  status,
  headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
});

const WINDOW_MINUTES = 15;
const MAX_SIGNUPS_PER_IP = 8;
const MAX_SIGNUPS_WITHOUT_IP = 3;

export async function handle(request: Request) {
  try {
    const { email: rawEmail, password, displayName } = schema.parse(superjson.parse(await request.text()));
    const email = rawEmail.trim().toLowerCase();
    const bucket = registrationRateLimitKey(request);
    const hasTrustedIp = Boolean(request.headers.get("x-floot-client-ip")?.trim());
    const limit = hasTrustedIp ? MAX_SIGNUPS_PER_IP : MAX_SIGNUPS_WITHOUT_IP;
    const now = new Date();
    const windowStart = new Date(now.getTime() - WINDOW_MINUTES * 60 * 1000);

    const outcome = await db.transaction().execute(async (trx) => {
      // Serialize attempts for this hashed bucket so concurrent requests cannot bypass the limit.
      await sql`SELECT pg_advisory_xact_lock(hashtextextended(${bucket},0))`.execute(trx);
      await trx.deleteFrom("loginAttempts").where("email", "=", bucket).where("attemptedAt", "<", windowStart).execute();
      const countRow = await trx.selectFrom("loginAttempts")
        .select(trx.fn.countAll<number>().as("count"))
        .where("email", "=", bucket)
        .where("success", "=", false)
        .where("attemptedAt", ">=", windowStart)
        .executeTakeFirst();
      if (Number(countRow?.count ?? 0) >= limit) return { type: "limited" as const };

      // Count all registration attempts, including attempts for an existing email.
      await trx.insertInto("loginAttempts").values({ email: bucket, attemptedAt: now, success: false }).execute();
      const existing = await trx.selectFrom("users").select("id")
        .where(sql`LOWER(email)`, "=", email).limit(1).executeTakeFirst();
      if (existing) return { type: "duplicate" as const };

      const passwordHash = await generatePasswordHash(password);
      const user = await trx.insertInto("users").values({ email, displayName, role: "user" })
        .returning(["id", "email", "displayName", "avatarUrl", "createdAt"]).executeTakeFirstOrThrow();
      await trx.insertInto("userPasswords").values({ userId: user.id, passwordHash }).execute();
      const sessionId = randomBytes(32).toString("hex");
      await trx.insertInto("sessions").values({
        id: sessionId, userId: user.id, createdAt: now, lastAccessed: now,
        expiresAt: new Date(now.getTime() + SessionExpirationSeconds * 1000),
      }).execute();
      return { type: "success" as const, user, sessionId, createdAt: now };
    });

    if (outcome.type === "limited") return respond({ message: "Too many signup attempts from this connection. Please try again later; the limit resets within 15 minutes." }, 429);
    if (outcome.type === "duplicate") return respond({ message: "email already in use" }, 409);

    const response = respond({ user: { ...outcome.user, role: "user" as const } });
    await setServerSession(response, { id: outcome.sessionId, createdAt: outcome.createdAt.getTime(), lastAccessed: outcome.createdAt.getTime() });
    return response;
  } catch (error) {
    if ((error as { code?: string } | null)?.code === "23505") return respond({ message: "email already in use" }, 409);
    if (error instanceof Error && error.name === "ZodError") return respond({ message: "Registration failed. Please try again." }, 400);
    return respond({ message: "Registration is temporarily unavailable. Please try again later." }, 503);
  }
}
