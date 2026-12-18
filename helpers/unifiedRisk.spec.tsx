import {buildUnifiedAssessment} from "./unifiedRisk";
describe("combined risk assessment",()=>{
 it("combines AI, message pattern and URL signal components",()=>{const r=buildUnifiedAssessment("high","Urgent verify account and pay immediately","http://bit.ly/example");expect(r.score).toBeGreaterThan(70);expect(r.components.linkPoints).toBeGreaterThan(0);});
 it("keeps clean low-risk text at the low end",()=>{const r=buildUnifiedAssessment("low","Your appointment is tomorrow.");expect(r.score).toBe(15);expect(r.band).toBe("Limited indicators");});
 it("caps the score and avoids probability language",()=>{const r=buildUnifiedAssessment("high","Urgent pay gift card verify password account suspended claim prize","http://bit.ly/example");expect(r.score).toBeLessThanOrEqual(100);expect(r.disclaimer.toLowerCase()).toContain("probability");});
});
