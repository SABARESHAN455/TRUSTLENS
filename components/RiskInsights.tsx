import React from "react";
import { Button } from "./Button";
import styles from "./RiskInsights.module.css";
import { serializeInsightsCsv } from "../helpers/serializeInsightsCsv";
import type { AppLanguage } from "../helpers/appTranslations";

export type InsightRecord = {
  id: string;
  message: string;
  risk: "low" | "medium" | "high";
  category?: string | null;
  summary: string;
  flags: string[];
  createdAt: string;
};

type Props = {
  records: InsightRecord[];
  loading: boolean;
  error: string;
  accountLabel: string;
  onRefresh: () => void;
  language?: AppLanguage;
};

const categoryNames: Record<string, string> = {
  phishing: "Phishing",
  impersonation: "Impersonation",
  payment_scam: "Payment scam",
  job_scam: "Job scam",
  prize_scam: "Prize scam",
  romance_scam: "Romance scam",
  investment_scam: "Investment scam",
  malware: "Malware",
  suspicious_link: "Suspicious link",
  other: "Other",
  unclear: "Unclear",
  not_recorded: "Not recorded",
};

const localizedCategoryNames: Record<AppLanguage, Record<string, string>> = {
  English: categoryNames,
  Tamil: { phishing:"ஃபிஷிங் மோசடி", impersonation:"ஆள்மாறாட்டம்", payment_scam:"பணம் செலுத்தும் மோசடி", job_scam:"வேலை மோசடி", prize_scam:"பரிசு மோசடி", romance_scam:"உறவு மோசடி", investment_scam:"முதலீட்டு மோசடி", malware:"தீங்கிழைக்கும் மென்பொருள்", suspicious_link:"சந்தேகமான இணைப்பு", other:"மற்றவை", unclear:"தெளிவில்லை", not_recorded:"பதிவு செய்யப்படவில்லை" },
  Hindi: { phishing:"फ़िशिंग धोखाधड़ी", impersonation:"पहचान की नकल", payment_scam:"भुगतान धोखाधड़ी", job_scam:"नौकरी धोखाधड़ी", prize_scam:"इनाम धोखाधड़ी", romance_scam:"रिश्ता धोखाधड़ी", investment_scam:"निवेश धोखाधड़ी", malware:"मैलवेयर", suspicious_link:"संदिग्ध लिंक", other:"अन्य", unclear:"स्पष्ट नहीं", not_recorded:"दर्ज नहीं" }
};

const labelFor = (value?: string | null, language: AppLanguage = "English") => {
  if (!value) return "Not recorded";
  const normalized = value.toLowerCase().replace(/[\s-]+/g, "_");
  return localizedCategoryNames[language][normalized] ?? normalized.replace(/_/g, " ").replace(/^\w/, x => x.toUpperCase());
};

export function RiskInsights({ records, loading, error, accountLabel, onRefresh, language = "English" }: Props) {
  const t = ({
    English: {eyebrow:"YOUR SAFETY OVERVIEW",title:"Risk",accent:"insights.",intro:"A summary of your opted-in saved checks. These patterns describe your saved history, not global scam trends.",export:"Export CSV",refresh:"Refresh",refreshing:"Refreshing…",source:"DATA SOURCE",emptyLoading:"Loading your saved-check insights…",emptyTitle:"No insights yet",emptyText:"Run a message check and enable “Save this analysis” to start building your private insights dashboard.",saved:"SAVED CHECKS",recent:"Recent records",high:"HIGH RISK",withFlags:"WITH WARNING SIGNS",indicator:"At least one indicator",patterns:"FLAGGED PATTERNS",distinct:"Distinct descriptions",activity:"7-DAY ACTIVITY",overTime:"Checks over time",last7:"Last 7 days",previous7:"Previous 7 days",activityHint:"Only saved records in the available history are counted. This is activity, not a measure of scam prevalence.",profile:"RISK PROFILE",levels:"Risk levels",classification:"CLASSIFICATION",categories:"Scam categories",byChecks:"By saved checks",noCategory:"No category data yet.",older:"Some older saved checks predate category tracking and are shown as “Not recorded”.",signals:"REPEATED SIGNALS",common:"Common warning patterns",noPatterns:"No warning patterns recorded in this history yet.",detector:"SMART SCAM PATTERN DETECTOR",themes:"Recurring themes",historyBased:"History-based",examples:"Examples:",themesEmpty:"Themes will appear as your opt-in saved history grows.",detectorHint:"This detector uses simple keyword/category rules on saved summaries and warning signs. It can miss patterns or match them incorrectly; it does not inspect unsaved messages or compare against global data.",center:"SCAM INTELLIGENCE CENTER",actions:"Safety actions",based:"Based on your history",actionsHint:"These suggestions are generated from your saved checks and general safety practices—not live global scam reports.",recentActivity:"RECENT ACTIVITY",latest:"Latest saved checks",disclaimer:"Insights are descriptive, not predictions. AI labels can be mistaken; verify suspicious requests through independently located official channels.",notRecorded:"Not recorded",highRisk:"High risk",mediumRisk:"Medium risk",lowRisk:"Low risk"},
    Tamil: {eyebrow:"உங்கள் பாதுகாப்பு மேலோட்டம்",title:"ஆபத்து",accent:"பகுப்பாய்வு.",intro:"நீங்கள் விருப்பத்துடன் சேமித்த சோதனைகளின் சுருக்கம். இவை உங்கள் வரலாற்றை மட்டுமே விவரிக்கின்றன; உலகளாவிய மோசடி போக்குகளை அல்ல.",export:"CSV ஏற்றுமதி",refresh:"புதுப்பி",refreshing:"புதுப்பிக்கிறது…",source:"தரவு மூலம்",emptyLoading:"சேமித்த சோதனைப் பகுப்பாய்வை ஏற்றுகிறது…",emptyTitle:"இன்னும் பகுப்பாய்வு இல்லை",emptyText:"ஒரு செய்தியைச் சரிபார்த்து, “இந்தப் பகுப்பாய்வைச் சேமி” என்பதைத் தேர்ந்தெடுத்து உங்கள் தனிப்பட்ட பலகையை உருவாக்கத் தொடங்குங்கள்.",saved:"சேமித்த சோதனைகள்",recent:"சமீபத்திய பதிவுகள்",high:"அதிக ஆபத்து",withFlags:"எச்சரிக்கை அறிகுறிகள் உள்ளவை",indicator:"குறைந்தது ஒரு அறிகுறி",patterns:"குறிக்கப்பட்ட முறைகள்",distinct:"தனித்த விளக்கங்கள்",activity:"7 நாள் செயல்பாடு",overTime:"காலப்போக்கிலான சோதனைகள்",last7:"கடந்த 7 நாட்கள்",previous7:"முந்தைய 7 நாட்கள்",activityHint:"கிடைக்கும் வரலாற்றில் சேமித்த பதிவுகள் மட்டுமே கணக்கிடப்படுகின்றன. இது செயல்பாட்டைக் காட்டுகிறது; மோசடி பரவலை அல்ல.",profile:"ஆபத்து விவரம்",levels:"ஆபத்து நிலைகள்",classification:"வகைப்படுத்தல்",categories:"மோசடி வகைகள்",byChecks:"சேமித்த சோதனைகளின் அடிப்படையில்",noCategory:"வகைத் தரவு இன்னும் இல்லை.",older:"சில பழைய பதிவுகளில் வகை கண்காணிப்பு இல்லை; அவை “பதிவு செய்யப்படவில்லை” எனக் காட்டப்படும்.",signals:"மீண்டும் தோன்றும் அறிகுறிகள்",common:"பொதுவான எச்சரிக்கை முறைகள்",noPatterns:"இந்த வரலாற்றில் எச்சரிக்கை முறைகள் இன்னும் பதிவாகவில்லை.",detector:"மோசடி முறை கண்டறிதல்",themes:"மீண்டும் தோன்றும் கருப்பொருள்கள்",historyBased:"வரலாறு அடிப்படையில்",examples:"எடுத்துக்காட்டுகள்:",themesEmpty:"நீங்கள் விருப்பத்துடன் வரலாற்றைச் சேமிக்கும்போது கருப்பொருள்கள் தோன்றும்.",detectorHint:"சேமித்த சுருக்கங்கள் மற்றும் எச்சரிக்கை அறிகுறிகளில் எளிய சொல்/வகை விதிகளை இந்தக் கருவி பயன்படுத்துகிறது. சில முறைகளைத் தவறவிடலாம் அல்லது தவறாகப் பொருத்தலாம்; சேமிக்காத செய்திகளையோ உலகளாவிய தரவையோ ஆய்வு செய்யாது.",center:"மோசடி விழிப்புணர்வு மையம்",actions:"பாதுகாப்பு நடவடிக்கைகள்",based:"உங்கள் வரலாற்றின் அடிப்படையில்",actionsHint:"இந்தப் பரிந்துரைகள் உங்கள் சேமித்த சோதனைகள் மற்றும் பொதுவான பாதுகாப்பு நடைமுறைகளிலிருந்து உருவாக்கப்படுகின்றன; நேரடி உலகளாவிய மோசடி அறிக்கைகள் அல்ல.",recentActivity:"சமீபத்திய செயல்பாடு",latest:"சமீபத்திய சேமித்த சோதனைகள்",disclaimer:"இந்தப் பகுப்பாய்வு விளக்கத்திற்கானது; கணிப்பல்ல. AI வகைப்படுத்தல் தவறாக இருக்கலாம்; சந்தேகமான கோரிக்கைகளைத் தனியாக அதிகாரப்பூர்வ வழிகளில் சரிபார்க்கவும்.",notRecorded:"பதிவு செய்யப்படவில்லை",highRisk:"அதிக ஆபத்து",mediumRisk:"நடுத்தர ஆபத்து",lowRisk:"குறைந்த ஆபத்து"},
    Hindi: {eyebrow:"आपकी सुरक्षा का सार",title:"जोखिम",accent:"जानकारी।",intro:"आपकी सहमति से सहेजी गई जाँचों का सार। ये पैटर्न आपके इतिहास का वर्णन करते हैं, वैश्विक धोखाधड़ी रुझानों का नहीं।",export:"CSV निर्यात करें",refresh:"रीफ़्रेश करें",refreshing:"रीफ़्रेश हो रहा है…",source:"डेटा स्रोत",emptyLoading:"सहेजी गई जाँचों की जानकारी लोड हो रही है…",emptyTitle:"अभी कोई जानकारी नहीं",emptyText:"संदेश जाँचें और अपना निजी डैशबोर्ड बनाने के लिए “यह विश्लेषण सहेजें” चुनें।",saved:"सहेजी गई जाँचें",recent:"हाल के रिकॉर्ड",high:"उच्च जोखिम",withFlags:"चेतावनी संकेतों सहित",indicator:"कम से कम एक संकेत",patterns:"चिह्नित पैटर्न",distinct:"अलग-अलग विवरण",activity:"7-दिन की गतिविधि",overTime:"समय के अनुसार जाँचें",last7:"पिछले 7 दिन",previous7:"उससे पहले के 7 दिन",activityHint:"केवल उपलब्ध इतिहास के सहेजे गए रिकॉर्ड गिने जाते हैं। यह गतिविधि है, धोखाधड़ी की व्यापकता का माप नहीं।",profile:"जोखिम प्रोफ़ाइल",levels:"जोखिम स्तर",classification:"वर्गीकरण",categories:"धोखाधड़ी श्रेणियाँ",byChecks:"सहेजी गई जाँचों के अनुसार",noCategory:"अभी श्रेणी डेटा नहीं है।",older:"कुछ पुराने रिकॉर्ड श्रेणी ट्रैकिंग से पहले के हैं और “दर्ज नहीं” दिखाए जाएँगे।",signals:"बार-बार दिखने वाले संकेत",common:"सामान्य चेतावनी पैटर्न",noPatterns:"इस इतिहास में अभी कोई चेतावनी पैटर्न दर्ज नहीं है।",detector:"स्मार्ट धोखाधड़ी पैटर्न पहचान",themes:"बार-बार आने वाले विषय",historyBased:"इतिहास पर आधारित",examples:"उदाहरण:",themesEmpty:"आपका वैकल्पिक रूप से सहेजा गया इतिहास बढ़ने पर विषय दिखेंगे।",detectorHint:"यह पहचानकर्ता सहेजे गए सारांश और चेतावनी संकेतों पर सरल शब्द/श्रेणी नियम लागू करता है। यह पैटर्न छोड़ सकता है या गलत मिलान कर सकता है; यह बिना सहेजे संदेशों या वैश्विक डेटा की जाँच नहीं करता।",center:"धोखाधड़ी जानकारी केंद्र",actions:"सुरक्षा कदम",based:"आपके इतिहास के आधार पर",actionsHint:"ये सुझाव आपके सहेजे गए रिकॉर्ड और सामान्य सुरक्षा तरीकों से बनते हैं, लाइव वैश्विक रिपोर्ट से नहीं।",recentActivity:"हाल की गतिविधि",latest:"हाल की सहेजी गई जाँचें",disclaimer:"यह जानकारी वर्णनात्मक है, भविष्यवाणी नहीं। AI लेबल गलत हो सकते हैं; संदिग्ध अनुरोधों को स्वतंत्र आधिकारिक माध्यम से सत्यापित करें।",notRecorded:"दर्ज नहीं",highRisk:"उच्च जोखिम",mediumRisk:"मध्यम जोखिम",lowRisk:"कम जोखिम"}
  } as const)[language];
  const total = records.length;
  const high = records.filter(x => x.risk === "high").length;
  const medium = records.filter(x => x.risk === "medium").length;
  const low = records.filter(x => x.risk === "low").length;
  const flagged = records.filter(x => x.flags.length > 0).length;
  const categoryCounts = records.reduce<Record<string, number>>((all, item) => {
    const key = item.category || "not_recorded";
    all[key] = (all[key] ?? 0) + 1;
    return all;
  }, {});
  const categories = Object.entries(categoryCounts).sort((a, b) => b[1] - a[1]);
  const maxCategory = Math.max(1, ...categories.map(([, count]) => count));
  const flagCounts = records.flatMap(x => x.flags).reduce<Record<string, number>>((all, item) => {
    const key = item.trim();
    if (key) all[key] = (all[key] ?? 0) + 1;
    return all;
  }, {});
  const patterns = Object.entries(flagCounts).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const themeRules = [
    { name: "Urgency or pressure", terms: /urgent|urgency|immediate|act now|deadline|expire|limited time|pressure/i },
    { name: "Payment or fee requests", terms: /payment|pay|fee|transfer|money|bank|crypto|gift card/i },
    { name: "Links or account verification", terms: /link|url|click|verify|verification|account|login|credential/i },
    { name: "Identity impersonation", terms: /impersonat|identity|pretend|official|authority|brand/i },
    { name: "Job or prize promises", terms: /job|employment|recruit|prize|winner|reward|offer/i },
    { name: "Personal data or codes", terms: /password|otp|code|pin|personal data|private information/i },
  ];
  const themePatterns = themeRules.map(rule => ({
    name: rule.name,
    count: records.filter(item => rule.terms.test([item.category, item.summary, ...item.flags].join(" "))).length,
    examples: records.filter(item => rule.terms.test([item.category, item.summary, ...item.flags].join(" "))).slice(0, 2),
  })).filter(x => x.count > 0).sort((a,b) => b.count-a.count);
  const safetyActions = [
    ...(high > 0 ? [{ title: "Review high-risk saved checks", detail: `${high} saved item(s) were labelled high risk. Re-check the explanations and avoid acting on requests until independently verified.`, priority: "Review" }] : []),
    ...(categories.some(([key]) => ["payment_scam", "investment_scam", "job_scam", "prize_scam"].includes(key)) ? [{ title: "Pause before sending money", detail: "Your saved categories include payment, investment, job or prize-related themes. Never pay unexpected fees or transfer money to unlock an offer; verify through a separate trusted channel.", priority: "Payments" }] : []),
    ...(patterns.some(([name]) => /urgency|urgent|pressure|immediate|deadline/i.test(name)) ? [{ title: "Slow down urgent requests", detail: "Repeated urgency-related signals appear in your saved history. Take time to verify; pressure is not a reason to skip checks.", priority: "Pressure" }] : []),
    ...(patterns.some(([name]) => /link|url|website|click/i.test(name)) ? [{ title: "Verify links without opening them", detail: "Link-related warning signs recur in your records. Navigate to the organisation's official site independently rather than following a message link.", priority: "Links" }] : []),
    { title: "Build a verification habit", detail: "For sensitive requests, contact the person or organisation using a contact method you already trust—not details supplied in the suspicious message.", priority: "Habit" },
  ].slice(0, 4);
  const riskRows = [
    { key: "high", label: t.highRisk, count: high },
    { key: "medium", label: t.mediumRisk, count: medium },
    { key: "low", label: t.lowRisk, count: low },
  ];
  const daily = Array.from({ length: 7 }, (_, index) => {
    const day = new Date(); day.setHours(0, 0, 0, 0); day.setDate(day.getDate() - (6 - index));
    const next = new Date(day); next.setDate(next.getDate() + 1);
    const count = records.filter(x => { const d = new Date(x.createdAt); return d >= day && d < next; }).length;
    return { label: day.toLocaleDateString(undefined, { weekday: "short" }), count };
  });
  const dailyMax = Math.max(1, ...daily.map(x => x.count));
  const thisWeek = records.filter(x => { const d = new Date(x.createdAt); const start = new Date(); start.setHours(0,0,0,0); start.setDate(start.getDate()-6); return d >= start; }).length;
  const priorWeek = records.filter(x => { const d = new Date(x.createdAt); const start = new Date(); start.setHours(0,0,0,0); start.setDate(start.getDate()-13); const end = new Date(); end.setHours(0,0,0,0); end.setDate(end.getDate()-6); return d >= start && d < end; }).length;

  function exportCsv() {
    if (!records.length) return;
    const csv = serializeInsightsCsv(records, value => labelFor(value, language));
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "trustlens-saved-insights.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return <section className={styles.wrap}>
    <div className={styles.heading}>
      <div><div className={styles.eyebrow}>{t.eyebrow}</div><h1>{t.title} <em>{t.accent}</em></h1>
        <p className={styles.intro}>{t.intro}</p>
      </div>
      <div className={styles.headingActions}><Button variant="outline" onClick={exportCsv} disabled={!records.length}>{t.export}</Button><Button variant="outline" onClick={onRefresh} disabled={loading}>{loading ? t.refreshing : `↻ ${t.refresh}`}</Button></div>
    </div>
    <div className={styles.source}>{t.source} · {accountLabel.toUpperCase()} · {language === "Tamil" ? "சமீபத்திய 50 பதிவுகள் வரை" : language === "Hindi" ? "अधिकतम 50 हाल के रिकॉर्ड" : "UP TO 50 MOST RECENT SAVED CHECKS"}</div>
    {error && <div className={styles.error}>{error}</div>}
    {loading && total === 0 ? <div className={styles.empty}>{t.emptyLoading}</div> : total === 0 ? <div className={styles.empty}><h3>{t.emptyTitle}</h3><p>{t.emptyText}</p></div> : <>
      <div className={styles.metrics}>
        <article><small>{t.saved}</small><strong>{total}</strong><span>{t.recent}</span></article>
        <article><small>{t.high}</small><strong className={styles.highText}>{high}</strong><span>{Math.round((high / total) * 100)}% {language === "Tamil" ? "சேமித்த சோதனைகளில்" : language === "Hindi" ? "सहेजी गई जाँचों में" : "of saved checks"}</span></article>
        <article><small>{t.withFlags}</small><strong>{flagged}</strong><span>{t.indicator}</span></article>
        <article><small>{t.patterns}</small><strong>{Object.keys(flagCounts).length}</strong><span>{t.distinct}</span></article>
      </div>
      <div className={styles.grid}>
        <article className={styles.panel}>
          <div className={styles.panelTitle}><div><small>{t.activity}</small><h2>{t.overTime}</h2></div><span>{t.last7}</span></div>
          <div className={styles.trend} role="img" aria-label={`Daily saved checks: ${daily.map(x=>`${x.label} ${x.count}`).join(", ")}`}>
            {daily.map((day,i)=><div className={styles.trendDay} key={i}><b>{day.count}</b><div className={styles.trendTrack}><i style={{height:`${(day.count/dailyMax)*100}%`}}/></div><small>{day.label}</small></div>)}
          </div>
          <div className={styles.weekCompare}><span>{t.last7} <b>{thisWeek}</b></span><span>{t.previous7} <b>{priorWeek}</b></span></div>
          <p className={styles.hint}>{t.activityHint}</p>
        </article>
        <article className={styles.panel}>
          <div className={styles.panelTitle}><div><small>{t.profile}</small><h2>{t.levels}</h2></div><span>{total} {language === "Tamil" ? "சோதனைகள்" : language === "Hindi" ? "जाँचें" : "checks"}</span></div>
          {riskRows.map(row => <div className={styles.barRow} key={row.key}><div><span>{row.label}</span><b>{row.count}</b></div><div className={styles.track}><i className={styles[row.key]} style={{ width: `${(row.count / total) * 100}%` }}/></div></div>)}
        </article>
        <article className={styles.panel}>
          <div className={styles.panelTitle}><div><small>{t.classification}</small><h2>{t.categories}</h2></div><span>{t.byChecks}</span></div>
          {categories.length ? categories.slice(0, 6).map(([key, count]) => <div className={styles.categoryRow} key={key}><div><span>{labelFor(key, language)}</span><b>{count}</b></div><div className={styles.track}><i style={{ width: `${(count / maxCategory) * 100}%` }}/></div></div>) : <p className={styles.muted}>{t.noCategory}</p>}
          {records.some(x => x.category === "not_recorded") && <p className={styles.hint}>{t.older}</p>}
        </article>
        <article className={styles.panel}>
          <div className={styles.panelTitle}><div><small>{t.signals}</small><h2>{t.common}</h2></div></div>
          {patterns.length ? <ol className={styles.patternList}>{patterns.map(([name, count]) => <li key={name}><span>{name}</span><b>{count}×</b></li>)}</ol> : <p className={styles.muted}>{t.noPatterns}</p>}
        </article>
        <article className={styles.panel}>
          <div className={styles.panelTitle}><div><small>{t.detector}</small><h2>{t.themes}</h2></div><span>{t.historyBased}</span></div>
          {themePatterns.length ? <div className={styles.themeList}>{themePatterns.map(theme=><div className={styles.themeItem} key={theme.name}><div><b>{theme.name}</b><span>{theme.count} / {total}</span></div><div className={styles.track}><i style={{width:`${Math.min(100,(theme.count/total)*100)}%`}}/></div><small>{t.examples} {theme.examples.map(x=>labelFor(x.category, language)).join(" · ")}</small></div>)}</div> : <p className={styles.muted}>{t.themesEmpty}</p>}
          <p className={styles.hint}>{t.detectorHint}</p>
        </article>
        <article className={styles.panel}>
          <div className={styles.panelTitle}><div><small>{t.center}</small><h2>{t.actions}</h2></div><span>{t.based}</span></div>
          <div className={styles.actionList}>{safetyActions.map((action,i)=><div className={styles.actionItem} key={i}><span>{action.priority}</span><div><b>{action.title}</b><p>{action.detail}</p></div></div>)}</div>
          <p className={styles.hint}>{t.actionsHint}</p>
        </article>
        <article className={styles.panel}>
          <div className={styles.panelTitle}><div><small>{t.recentActivity}</small><h2>{t.latest}</h2></div></div>
          <div className={styles.recent}>{records.slice(0, 5).map(item => <div className={styles.recentRow} key={item.id}><div><b>{item.message.length > 58 ? item.message.slice(0, 58) + "…" : item.message}</b><small>{new Date(item.createdAt).toLocaleString()}</small></div><span className={styles[item.risk]}>{item.risk.toUpperCase()}</span></div>)}</div>
        </article>
      </div>
      <p className={styles.disclaimer}>{t.disclaimer}</p>
    </>}
  </section>;
}
