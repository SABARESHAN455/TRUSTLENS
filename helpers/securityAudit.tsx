export type AuditStatus = "implemented" | "review" | "not_verified";
export type AuditItem = { id:string; title:string; status:AuditStatus; detail:string; recommendation:string };
export function buildSecurityAudit(): AuditItem[] {
 return [
 {id:"sessions",title:"Session expiry and cookie policy",status:"implemented",detail:"Shared expiry policy, cookie flags and database expiry enforcement are implemented and covered by specs.",recommendation:"Confirm behaviour against the deployed environment."},
 {id:"history-read",title:"Account history authentication and rate limit",status:"implemented",detail:"Authenticated account-history reads and database-backed rate-limit logic have specs.",recommendation:"Monitor limiter behaviour and tune thresholds as needed."},
 {id:"history-owner",title:"Saved-history owner scoping",status:"implemented",detail:"Owner-scoped history access has automated coverage.",recommendation:"Review access rules whenever storage routes change."},
 {id:"deletion",title:"Account deletion flow",status:"implemented",detail:"Password-confirmed account deletion and response safeguards are implemented with specs.",recommendation:"Verify deletion behaviour and backups in the deployment."},
 {id:"registration",title:"Registration rate limiting",status:"implemented",detail:"Registration rate-limit helper is covered by automated tests.",recommendation:"Review abuse monitoring and recovery paths."},
 {id:"url",title:"No automatic URL fetch",status:"implemented",detail:"URL inspection is local heuristic parsing. The Gemini request has no search or URL tools; URLs are never fetched by TrustLens.",recommendation:"Keep any future link-fetching feature isolated and reviewed."},
 {id:"privacy",title:"Opt-in persistence and provider disclosure",status:"review",detail:"Saved history is opt-in and deletion controls exist. Text and screenshot analysis both use server-side Gemini requests with separate consent gates; provider processing and free-tier data-use terms require clear disclosure before submission.",recommendation:"Keep both consent gates visible, avoid sensitive input, and review current provider retention and privacy terms."},
 {id:"secrets",title:"Server-side AI key and deployment secrets",status:"not_verified",detail:"Text and screenshot endpoints read GEMINI_API_KEY only on the server; the project resource inventory reports a connected credential. Runtime availability, deployment secret protection, JWT_SECRET configuration and rotation have not been independently verified; no key value is exposed in this audit.",recommendation:"Verify server-side secret availability and JWT_SECRET configuration in the deployment without displaying or copying values; keep the provider project on its free tier unless paid use is explicitly approved."},
 {id:"database",title:"Live database and access controls",status:"not_verified",detail:"Live database configuration and access controls have not been independently verified.",recommendation:"Verify access control, backups, migrations, and recovery."},
 {id:"external",title:"Independent security testing",status:"not_verified",detail:"No independent penetration test or live deployment scan is represented by this report.",recommendation:"Arrange an independent security review before public launch."}
 ];
}
export function summarizeSecurityAudit(items:AuditItem[] = buildSecurityAudit()) {
 const implemented=items.filter(x=>x.status==="implemented").length;
 const review=items.filter(x=>x.status==="review").length;
 const notVerified=items.filter(x=>x.status==="not_verified").length;
 return {total:items.length,implemented,review,notVerified,completionPercent:items.length?Math.round(implemented/items.length*100):0};
}

