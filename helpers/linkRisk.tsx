export type LinkSignal={label:string;detail:string};
const SHORTENERS=new Set(["bit.ly","tinyurl.com","t.co","goo.gl","ow.ly","is.gd","buff.ly","cutt.ly","shorturl.at","rebrand.ly"]);
export function inspectLink(input:string){
 const raw=input.trim();const signals:LinkSignal[]=[];
 if(!raw||raw.length>2048)return {valid:false,host:"",signals:[{label:"Invalid input",detail:"Enter a single URL shorter than 2,048 characters."}]};
 if(/\s/.test(raw))return {valid:false,host:"",signals:[{label:"Whitespace in URL",detail:"Remove spaces, tabs, and line breaks from the URL, then inspect it again."}]};
 let parsed:URL;try{parsed=new URL(raw.includes("://")?raw:`https://${raw}`);}catch{return {valid:false,host:"",signals:[{label:"Invalid URL",detail:"This text could not be parsed as a URL."}]};}
 if(!["http:","https:"].includes(parsed.protocol))signals.push({label:"Unexpected protocol",detail:"This URL does not use HTTP or HTTPS."});
 if(parsed.protocol==="http:")signals.push({label:"Unencrypted connection",detail:"HTTP does not encrypt the connection to the site."});
 if(parsed.username||parsed.password)signals.push({label:"Embedded credentials",detail:"The URL contains a username or password section, which can obscure the destination."});
 const host=parsed.hostname.toLowerCase();
 if(host.startsWith("xn--")||host.split(".").some(part=>part.startsWith("xn--")))signals.push({label:"Internationalized hostname",detail:"This hostname uses encoded characters; inspect its spelling carefully."});
 if(/^\d{1,3}(\.\d{1,3}){3}$/.test(host)||host.includes(":"))signals.push({label:"IP address hostname",detail:"The destination is written as an IP address instead of a familiar domain."});
 if(host.split(".").length>4)signals.push({label:"Many subdomains",detail:"The hostname has several subdomain levels; check which part is the registered domain."});
 if(host.length>50)signals.push({label:"Long hostname",detail:"The hostname is unusually long and may be difficult to recognize."});

 if(/login|verify|secure|account|update|gift|reward|wallet|bank/i.test(host))signals.push({label:"Words often used in lures",detail:"The hostname includes terms frequently used in account or offer messages; context matters."});
 if(SHORTENERS.has(host))signals.push({label:"URL shortener",detail:"This service may hide the final destination. TrustLens does not expand it; verify the link independently."});
 if(parsed.port&& !["80","443"].includes(parsed.port))signals.push({label:"Unusual port",detail:"The URL specifies a non-standard web port. This is not inherently unsafe, but deserves checking."});
 if(parsed.pathname.length>120)signals.push({label:"Long URL path",detail:"The path is unusually long and may be difficult to review."});
 if(parsed.search.length>180)signals.push({label:"Long query string",detail:"The URL includes a lengthy query string. Avoid sharing it publicly as it may contain private tokens."});
 if(/%[0-9a-f]{2}/i.test(parsed.pathname))signals.push({label:"Encoded path characters",detail:"The path contains encoded characters; this alone is not evidence of fraud."});
 return {valid:true,host,signals};
}
