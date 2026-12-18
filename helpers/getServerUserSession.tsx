import { db } from "./db";
import { User } from "./User";
import { CleanupProbability, getServerSessionOrThrow, NotAuthenticatedError } from "./getSetServerSession";

export async function getServerUserSession(request: Request) {
  const session = await getServerSessionOrThrow(request);
  const now = new Date();

  // Occasionally remove sessions whose database expiry has passed.
  if (Math.random() < CleanupProbability) {
    try {
      await db.deleteFrom("sessions").where("expiresAt", "<", now).execute();
    } catch (cleanupError) {
      console.error("Session cleanup error:", cleanupError);
    }
  }

  // JWT validity alone is insufficient: the database row is the revocation authority.
  const results = await db.selectFrom("sessions")
    .innerJoin("users", "sessions.userId", "users.id")
    .select([
      "sessions.id as sessionId", "sessions.createdAt as sessionCreatedAt",
      "sessions.lastAccessed as sessionLastAccessed", "sessions.expiresAt as sessionExpiresAt",
      "users.id", "users.email", "users.displayName", "users.role", "users.avatarUrl",
    ])
    .where("sessions.id", "=", session.id)
    .where("sessions.expiresAt", ">", now)
    .limit(1).execute();

  if (results.length === 0) throw new NotAuthenticatedError();
  const result = results[0];
  const user = { id: result.id, email: result.email, displayName: result.displayName,
    avatarUrl: result.avatarUrl, role: result.role };
  await db.updateTable("sessions").set({ lastAccessed: now })
    .where("id", "=", session.id).where("expiresAt", ">", now).execute();

  return { user: user satisfies User, session: { ...session, lastAccessed: now } };
}

