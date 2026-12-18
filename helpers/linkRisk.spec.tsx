import {inspectLink} from "./linkRisk";
describe("link risk inspection",()=>{
 it("flags HTTP and credential-obscured URLs without visiting them",()=>{const r=inspectLink("http://user:pass@example.com/login");expect(r.valid).toBe(true);expect(r.signals.some(x=>x.label==="Unencrypted connection")).toBe(true);expect(r.signals.some(x=>x.label==="Embedded credentials")).toBe(true);});
 it("accepts a simple HTTPS URL without inventing a risk verdict",()=>{const r=inspectLink("https://example.com");expect(r.valid).toBe(true);expect(r.signals.length).toBe(0);});
 it("rejects spaces and control whitespace before parsing the hostname",()=>{const r=inspectLink("https://sabareshanm portfolio.eight.vercel.app");expect(r.valid).toBe(false);expect(r.host).toBe("");expect(r.signals[0].label).toBe("Whitespace in URL");expect(inspectLink("https://example.com\n/login").valid).toBe(false);});
 it("rejects unparseable input",()=>{expect(inspectLink("not-a-valid-host-%%%").valid).toBe(false);});
 it("flags common shortener hostnames without expanding them",()=>{const r=inspectLink("https://bit.ly/example");expect(r.signals.some(x=>x.label==="URL shortener")).toBe(true);});
 it("flags non-standard ports",()=>{const r=inspectLink("https://example.com:8443");expect(r.signals.some(x=>x.label==="Unusual port")).toBe(true);});
 it("flags lengthy query strings and encoded path",()=>{const r=inspectLink("https://example.com/%20safe?x="+"a".repeat(200));expect(r.signals.some(x=>x.label==="Encoded path characters")).toBe(true);expect(r.signals.some(x=>x.label==="Long query string")).toBe(true);});
});
