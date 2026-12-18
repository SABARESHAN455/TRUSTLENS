import { z } from "zod";
import superjson from "superjson";

export const schema = z.object({ password: z.string().min(1, "Enter your current password.").max(128) });
export type InputType = z.infer<typeof schema>;
export type OutputType = { deleted: true };

export const postAccountDelete = async (body: InputType, init?: RequestInit): Promise<OutputType> => {
  const validated = schema.parse(body);
  const result = await fetch("/_api/account-delete", {
    method: "POST",
    body: superjson.stringify(validated),
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
    credentials: "include",
  });
  if (!result.ok) {
    const parsed = superjson.parse<{ error?: string }>(await result.text());
    throw new Error(parsed.error || "Could not delete account.");
  }
  return superjson.parse<OutputType>(await result.text());
};
