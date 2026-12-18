export type ComparisonRecord = { id: string; message: string; category?: string; summary: string; flags: string[]; risk: "low"|"medium"|"high" };
const themes = [
  { name: "Urgency or pressure", rx: /urgent|immediately|act now|deadline|expire|limited time|asap/i },
  { name: "Payment or fees", rx: /pay|payment|fee|transfer|bank|crypto|gift card|money/i },
  { name: "Links or verification", rx: /link|click|verify|verification|login|account|url/i },
  { name: "Impersonation", rx: /official|support|authority|impersonat|pretend|identity/i },
  { name: "Jobs or prizes", rx: /job|recruit|employment|prize|winner|reward|offer/i },
  { name: "Personal data or codes", rx: /password|otp|pin|code|personal data|credential/i },
];
const textOf = (r: ComparisonRecord) => [r.message,r.category,r.summary,...r.flags].join(" ");
export function compareMessageWithHistory(message: string, records: ComparisonRecord[]) {
  const current = themes.filter(t=>t.rx.test(message)).map(t=>t.name);
  const matches = records.map(record=>({record, shared:current.filter(theme=>themes.find(t=>t.name===theme)?.rx.test(textOf(record)))})).filter(x=>x.shared.length>0);
  return { currentThemes: current, matches: matches.slice(0,5), totalMatches: matches.length };
}
