import { z } from "zod";
import superjson from "superjson";
export const schema=z.object({message:z.string().min(1).max(8000),risk:z.enum(["low","medium","high"]),category:z.enum(["phishing","impersonation","payment_scam","job_scam","prize_scam","romance_scam","investment_scam","malware","suspicious_link","other","unclear"]).default("unclear"),summary:z.string().max(2000),flags:z.array(z.string().max(250)).max(12),nextSteps:z.array(z.string().max(500)).max(8)});
export type InputType=z.infer<typeof schema>;export type OutputType={saved:boolean};
export const postAccountCheck=async(body:InputType,init?:RequestInit):Promise<OutputType>=>{const v=schema.parse(body);const r=await fetch("/_api/account-checks",{method:"POST",body:superjson.stringify(v),...init,headers:{"Content-Type":"application/json",...(init?.headers??{})}});if(!r.ok)throw new Error("Could not save account check.");return superjson.parse<OutputType>(await r.text());};
