import { buildSecurityAudit, summarizeSecurityAudit } from "./securityAudit";
describe("TrustLens audit checklist",()=>{
 it("reports explicit statuses without pretending unverified items passed",()=>{
 const items=buildSecurityAudit(); const s=summarizeSecurityAudit(items);
 expect(s.total).toBe(10); expect(s.implemented).toBe(6); expect(s.review).toBe(1); expect(s.notVerified).toBe(3);
 expect(items.filter(x=>x.status==="not_verified").every(x=>x.recommendation.length>0)).toBeTrue();
 });
 it("describes the active screenshot provider accurately and keeps live secret checks unverified",()=>{
  const items=buildSecurityAudit();
  const privacy=items.find(x=>x.id==="privacy")!;
  const secrets=items.find(x=>x.id==="secrets")!;
  expect(privacy.detail).toContain("screenshot analysis");
  expect(privacy.detail).not.toContain("paused pending migration");
  expect(secrets.status).toBe("not_verified");
  expect(secrets.detail).toContain("connected credential");
  expect(secrets.detail).toContain("JWT_SECRET");
 });
 it("handles an empty audit safely",()=>expect(summarizeSecurityAudit([]).completionPercent).toBe(0));
});
