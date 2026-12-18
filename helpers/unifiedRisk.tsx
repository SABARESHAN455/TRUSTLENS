import {detectScamPatterns} from "./scamPatterns";
import {inspectLink} from "./linkRisk";
type Risk="low"|"medium"|"high";
export function buildUnifiedAssessment(risk:Risk,message:string,url:string=""){
 const pattern=detectScamPatterns(message);
 const link=url.trim()?inspectLink(url):null;
 const linkPoints=link?.valid?Math.min(link.signals.length*5,20):0;
 const base=risk==="high"?70:risk==="medium"?40:15;
 const patternPoints=Math.min(pattern.points*3,20);
 const score=Math.min(100,base+patternPoints+linkPoints);
 const band=score>=70?"Elevated indicators":score>=40?"Moderate indicators":"Limited indicators";
 return {score,band,aiRisk:risk,patternMatches:pattern.matches,linkSignals:link?.valid?link.signals:[],components:{aiBase:base,patternPoints,linkPoints},disclaimer:"This combined indicator score is a prototype heuristic, not a probability, verdict, or guarantee. AI assessment, keyword patterns and URL characteristics can be wrong. Verify independently."};
}
