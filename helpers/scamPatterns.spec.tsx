import {detectScamPatterns} from "./scamPatterns";
describe("scam pattern detector",()=>{
 it("detects combinations of urgency, codes and payment requests",()=>{const r=detectScamPatterns("Urgent! Verify your account with OTP immediately and pay a processing fee.");expect(r.matches.length).toBeGreaterThanOrEqual(3);});
 it("does not treat a plain appointment as a scam pattern",()=>{const r=detectScamPatterns("Hi, your appointment is confirmed for tomorrow.");expect(r.matches.length).toBe(0);});
 it("returns explanatory details and a cautious band",()=>{const r=detectScamPatterns("Congratulations, claim your prize now.");expect(r.band).toBe("some indicators");expect(r.disclaimer.length).toBeGreaterThan(20);});
});
