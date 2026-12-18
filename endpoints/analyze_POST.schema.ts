import { z } from "zod";
import superjson from "superjson";

export const schema = z.object({
  message: z.string().trim().min(5, { error: "Paste a longer message to analyse." }).max(8000, { error: "Please limit the message to 8,000 characters." }),
  language: z.enum(["English","Tamil","Hindi"]).default("English"),
});
export type InputType = z.infer<typeof schema>;
export type OutputType = {
  risk: "low" | "medium" | "high";
  category: "phishing" | "impersonation" | "payment_scam" | "job_scam" | "prize_scam" | "romance_scam" | "investment_scam" | "malware" | "suspicious_link" | "other" | "unclear";
  summary: string;
  flags: string[];
  nextSteps: string[];
  disclaimer: string;
};
export const postAnalyze = async (body: InputType, init?: RequestInit): Promise<OutputType> => {
  const validated = schema.parse(body);
  const result = await fetch("/_api/analyze", {
    method: "POST",
    body: superjson.stringify(validated),
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
  });
  if (!result.ok) {
    const parsed = superjson.parse<{ error: string; code?: string }>(await result.text());
    throw new Error(parsed.error || "Analysis unavailable");
  }
  return superjson.parse<OutputType>(await result.text());
};