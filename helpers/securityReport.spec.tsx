import { createSecurityReportText } from "./securityReport";
describe("security report export",()=>{
 it("includes audit status, summary and disclaimer",()=>{
 const report=createSecurityReportText(undefined,"2026-12-01T00:00:00Z");
 expect(report).toContain("TRUSTLENS SECURITY AUDIT REPORT");
 expect(report).toContain("Implemented: 6");
 expect(report).toContain("Not verified: 3");
 expect(report).toContain("not a security score");
 expect(report).toContain("not a live security assessment");
 });
 it("accepts a custom empty checklist",()=>{
 const report=createSecurityReportText([],"fixed");
 expect(report).toContain("Checklist items: 0");
 expect(report).toContain("Generated: fixed");
 });
});
