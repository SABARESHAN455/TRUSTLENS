import React, { useEffect, useState } from "react";
import { PasswordLoginForm } from "../components/PasswordLoginForm";
import { PasswordRegisterForm } from "../components/PasswordRegisterForm";
import type { AppLanguage } from "../helpers/appTranslations";
import { getRouteTranslations } from "../helpers/routeTranslations";
import { getDocumentLocale } from "../helpers/languageLocale";
import styles from "./login.module.css";

function readLanguage(): AppLanguage {
  try { const saved = localStorage.getItem("trustlens-language"); return saved === "Tamil" || saved === "Hindi" ? saved : "English"; }
  catch { return "English"; }
}

export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [language, setLanguage] = useState<AppLanguage>(readLanguage);
  const t = getRouteTranslations(language);

  useEffect(() => {
    try { localStorage.setItem("trustlens-language", language); } catch { /* storage may be unavailable */ }
    document.documentElement.lang = getDocumentLocale(language);
  }, [language]);

  return <main className={styles.page}><div className={styles.card}>
    <label>{t.language} <select value={language} onChange={e => setLanguage(e.target.value as AppLanguage)}><option>English</option><option>Tamil</option><option>Hindi</option></select></label>
    <div className={styles.brand}><span>◈</span><div><strong>TrustLens</strong><small>{t.tagline}</small></div></div>
    <p className={styles.eyebrow}>{t.eyebrow}</p>
    <h1>{mode === "login" ? t.welcome : t.create}</h1>
    <p className={styles.intro}>{mode === "login" ? t.continue : t.getStarted}</p>
    {mode === "login" ? <PasswordLoginForm language={language} /> : <PasswordRegisterForm language={language} />}
    <div className={styles.switch}>{mode === "login" ? t.newHere : t.existing}
      <button onClick={() => setMode(mode === "login" ? "register" : "login")}>{mode === "login" ? t.createButton : t.login}</button>
    </div>
    <a className={styles.back} href="/">{t.backTrustLens}</a>
  </div></main>;
}
   37