import { buildSecurityAudit, summarizeSecurityAudit, type AuditItem } from "./securityAudit";
export function createSecurityReportText(items:AuditItem[]=buildSecurityAudit(), generatedAt:string=new Date().toISOString()) {
 const summary=summarizeSecurityAudit(items);
 return ["TRUSTLENS SECURITY AUDIT REPORT","Pause. Check. Protect.","",`Generated: ${generatedAt}`,"","SUMMARY",`Checklist items: ${summary.total}`,`Implemented: ${summary.implemented}`,`Needs review: ${summary.review}`,`Not verified: ${summary.notVerified}`,`Implemented ratio: ${summary.completionPercent}% (not a security score)`,"","DETAILS",...items.flatMap((item,i)=>[`${i+1}. ${item.title}`,`Status: ${item.status.toUpperCase().replace("_"," ")}`,item.detail,`Recommendation: ${item.recommendation}`,""]), "","DISCLAIMER","This report reflects a code checklist snapshot, not a live security assessment, penetration test, or guarantee. Verify deployment configuration independently."].join("\n");
}

