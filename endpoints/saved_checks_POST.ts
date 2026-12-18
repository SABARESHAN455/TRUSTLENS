import { schema } from "./saved_checks_POST.schema";
import superjson from "superjson";
import { db } from "../helpers/db";
import { createHash } from "node:crypto";
import { allowAccountHistoryMutation } from "../helpers/accountHistoryRateLimit";
const respond=(body:unknown,status=200)=>new Response(superjson.stringify(body),{status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store, max-age=0","Pragma":"no-cache","X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer","X-Frame-Options":"DENY"}});
export async function handle(request:Request){try{const data=schema.parse(superjson.parse(await request.text()));if(!await allowAccountHistoryMutation(request,"save"))return respond({error:"Too many history saves. Please wait before trying again.",code:"HISTORY_RATE_LIMITED"},429);const ownerTokenHash=createHash("sha256").update(data.ownerToken).digest("hex");await db.insertInto("trustlensSavedChecks").values({ownerTokenHash,originalMessage:data.message,risk:data.risk,category:data.category,summary:data.summary,flags:data.flags,nextSteps:data.nextSteps}).execute();return respond({saved:true});}catch(e){if(e instanceof Error&&e.name==="ZodError")return respond({error:"Invalid save request."},400);return respond({error:"Saving is temporarily unavailable."},503);}}
