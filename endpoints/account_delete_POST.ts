import { schema } from "./account_delete_POST.schema";
import superjson from "superjson";
import { db } from "../helpers/db";
import { sql } from "kysely";
import { compare } from "bcryptjs";
import { getServerUserSession } from "../helpers/getServerUserSession";
import { NotAuthenticatedError } from "../helpers/getSetServerSession";
import { clearServerSession } from "../helpers/getSetServerSession";

const respond = (body: unknown, status = 200) => new Response(superjson.stringify(body), { status, headers: {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store, max-age=0",
  "Pragma": "no-cache",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "X-Frame-Options": "DENY",
} });

export async function handle(request: Request) {
  try {
    const { user } = await getServerUserSession(request);
    const data = schema.parse(superjson.parse(await request.text()));
    const stored = await db.selectFrom("userPasswords").select("passwordHash").where("userId", "=", user.id).executeTakeFirst();
    if (!stored || !(await compare(data.password, stored.passwordHash))) return respond({ error: "Current password is incorrect." }, 403);

    await db.transaction().execute(async (trx) => {
      await trx.deleteFrom("trustlensSavedChecks").where("userId", "=", user.id).execute();
      await trx.deleteFrom("passwordResetCodes").where("userId", "=", user.id).execute();
      await trx.deleteFrom("sessions").where("userId", "=", user.id).execute();
      await trx.deleteFrom("userPasswords").where("userId", "=", user.id).execute();
      await trx.deleteFrom("loginAttempts").where(sql`LOWER(email)`, "=", user.email.trim().toLowerCase()).execute();
      await trx.deleteFrom("users").where("id", "=", user.id).execute();
    });

    const response = respond({ deleted: true as const });
    clearServerSession(response);
    return response;
  } catch (error) {
    if (error instanceof NotAuthenticatedError) return respond({ error: "Sign in again to delete your account." }, 401);
    if (error instanceof Error && error.name === "ZodError") return respond({ error: "Enter your current password." }, 400);
    return respond({ error: "Account deletion is temporarily unavailable. No confirmation was returned." }, 503);
  }
}

