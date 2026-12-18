import { compareMessageWithHistory } from "./messageComparison";
describe("message history comparison",()=>{
 it("finds shared heuristic themes without requiring exact text",()=>{
  const result=compareMessageWithHistory("Urgent: click the link and verify your account",[{id:"a",message:"Bank account verification link",summary:"Login check",category:"phishing",flags:["Link"] ,risk:"high"}]);
  expect(result.currentThemes).toContain("Urgency or pressure");expect(result.matches.length).toBe(1);expect(result.matches[0].shared).toContain("Links or verification");
 });
 it("returns no matches for unrelated saved history",()=>{expect(compareMessageWithHistory("Hello, meeting tomorrow?",[{id:"b",message:"Routine reminder",summary:"",flags:[],risk:"low"}]).totalMatches).toBe(0);});
});
