import { z } from "zod";
import superjson from "superjson";

export const schema = z.object({
  imageData: z.string().max(5_500_000).regex(/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/, { error: "Choose a supported JPEG, PNG or WebP image." }),
  language: z.enum(["English", "Tamil", "Hindi"]).default("English"),
});
export type InputType = z.infer<typeof schema>;
export type OutputType = { risk: "low"|"medium"|"high"; category: "phishing" | "impersonation" | "payment_scam" | "job_scam" | "prize_scam" | "romance_scam" | "investment_scam" | "malware" | "suspicious_link" | "other" | "unclear"; extractedText: string; summary: string; flags: string[]; nextSteps: string[]; disclaimer: string };
export const postImageAnalyze = async (body: InputType, init?: RequestInit): Promise<OutputType> => {
  const validated = schema.parse(body);
  const result = await fetch("/_api/image_analyze", { method: "POST", body: superjson.stringify(validated), ...init, headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) } });
  if (!result.ok) { const parsed = superjson.parse<{error:string}>(await result.text()); throw new Error(parsed.error || "Image analysis unavailable"); }
  return superjson.parse<OutputType>(await result.text());
};
