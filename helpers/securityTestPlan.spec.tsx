import { buildSecurityTestPlan } from "./securityTestPlan";
describe("TrustLens manual security test plan",()=>{
 it("includes key release checks and safe testing boundaries",()=>{
  const plan=buildSecurityTestPlan("fixed-time");
  expect(plan).toContain("Generated: fixed-time");
  expect(plan).toContain("Two-account ownership isolation");
  expect(plan).toContain("Do not run load tests");
  expect(plan).toContain("Result: NOT RUN");
  expect(plan).toContain("not an automated penetration test");
 });
 it("does not imply that manual checks have passed",()=>{
  const plan=buildSecurityTestPlan();
  expect(plan).toContain("Result: NOT RUN");
  expect(plan).toContain("Live database isolation");
 });
});
