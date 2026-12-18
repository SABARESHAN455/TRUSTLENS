export type PatternMatch={id:string;label:string;detail:string;weight:number};
const patterns: {id:string;label:string;detail:string;weight:number;rx:RegExp}[]=[
 {id:"urgency",label:"Urgency or pressure",detail:"The message pushes for immediate action or uses a deadline.",weight:2,rx:/\b(urgent|immediately|act now|asap|last chance|expire|within \d+|limited time)\b/i},
 {id:"credential",label:"Credentials or codes",detail:"It asks for a password, OTP, PIN, verification or recovery code.",weight:3,rx:/\b(password|otp|pin|verification code|security code|recovery code|login credentials)\b/i},
 {id:"payment",label:"Unexpected payment",detail:"It mentions payment, fees, transfers, gift cards or cryptocurrency.",weight:2,rx:/\b(pay(?:ment)?|processing fee|transfer money|gift card|crypto(?:currency)?|bitcoin|deposit|wire transfer)\b/i},
 {id:"threat",label:"Threat or consequence",detail:"It threatens suspension, arrest, penalty, loss or other consequences.",weight:3,rx:/\b(arrest|legal action|penalty|suspend(?:ed)?|blocked|terminate|fine|account closure)\b/i},
 {id:"prize",label:"Prize or reward",detail:"It promises a prize, reward, lottery win or unexpected benefit.",weight:2,rx:/\b(prize|winner|won|reward|lottery|congratulations|claim your)\b/i},
 {id:"impersonation",label:"Authority or impersonation",detail:"It claims to represent a bank, government, support team or authority.",weight:2,rx:/\b(bank|government|police|customs|tax department|customer support|official support|administrator)\b/i},
 {id:"job",label:"Job or task offer",detail:"It describes an unexpected job, task, commission or recruitment offer.",weight:2,rx:/\b(job offer|work from home|task(?:s)?|commission|recruit(?:ment)?|earn daily|salary)\b/i},
 {id:"investment",label:"Investment promise",detail:"It makes investment or return claims that need independent verification.",weight:3,rx:/\b(guaranteed profit|risk[- ]free|double your money|investment return|trading profit)\b/i},
 {id:"personal",label:"Personal information request",detail:"It asks for personal details or sensitive information.",weight:2,rx:/\b(share your details|personal information|identity proof|aadhaar|pan number|card details)\b/i},
 {id:"link",label:"Link or account verification",detail:"It encourages clicking a link or verifying an account.",weight:1,rx:/\b(click (?:the )?link|verify (?:your )?account|update (?:your )?account|login here|link below)\b/i},
];
export function detectScamPatterns(message:string,extraSignals:string[]=[]){
 const text=[message,...extraSignals].join(" ");
 const matches=patterns.filter(p=>p.rx.test(text)).map(({id,label,detail,weight})=>({id,label,detail,weight}));
 const points=matches.reduce((n,m)=>n+m.weight,0);
 const band=points>=7?"many indicators":points>=4?"several indicators":points>=1?"some indicators":"few indicators";
 const protectiveContext=/\b(never share|do not share|don't share|avoid sharing|protect yourself|stay safe|warning signs|scam awareness|security tips|verify independently)\b/i.test(text);
 return {matches,points,band,protectiveContext,contextNote:protectiveContext?"Protective or educational wording may also contain these keywords. The detector does not interpret intent, so review the message context.":"",disclaimer:"This local pattern scan is only a screening aid. Patterns can occur in legitimate messages and scammers may avoid these words. It is not a probability or verdict."};
}
