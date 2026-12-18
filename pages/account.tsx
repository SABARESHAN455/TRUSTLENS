import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../helpers/useAuth";
import type { AppLanguage } from "../helpers/appTranslations";
import { getRouteTranslations } from "../helpers/routeTranslations";
import { getDocumentLocale } from "../helpers/languageLocale";
import styles from "./account.module.css";
import { postAccountDelete } from "../endpoints/account_delete_POST.schema";
import { getAccountChecks } from "../endpoints/account_checks_GET.schema";
import { serializePrivacyExport } from "../helpers/serializePrivacyExport";

function readLanguage(): AppLanguage {
  try { const saved = localStorage.getItem("trustlens-language"); return saved === "Tamil" || saved === "Hindi" ? saved : "English"; }
  catch { return "English"; }
}

export default function AccountPage() {
  const { authState, logout } = useAuth();
  const navigate = useNavigate();
  const [language, setLanguage] = useState<AppLanguage>(readLanguage);
  const [deletePassword, setDeletePassword] = useState("");
  const [deleteBusy, setDeleteBusy] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [exportBusy, setExportBusy] = useState(false);
  const [exportError, setExportError] = useState("");
  const t = getRouteTranslations(language);

  useEffect(() => {
    try { localStorage.setItem("trustlens-language", language); } catch { /* storage may be unavailable */ }
    document.documentElement.lang = getDocumentLocale(language);
  }, [language]);

  if (authState.type === "loading") return <main className={styles.page}><div className={styles.card}>{t.loading}</div></main>;
  if (authState.type !== "authenticated") return <main className={styles.page}><div className={styles.card}>
    <label>{t.language} <select value={language} onChange={e => setLanguage(e.target.value as AppLanguage)}><option>English</option><option>Tamil</option><option>Hindi</option></select></label>
    <div className={styles.brand}>◈ TrustLens</div><h1>{t.account}</h1><p>{t.notSignedIn}</p>
    <button onClick={() => navigate("/login")}>{t.signIn}</button><button className={styles.secondary} onClick={() => navigate("/")}>{t.back}</button>
  </div></main>;

  const user = authState.user;
  async function exportAccountHistory() {
    setExportBusy(true); setExportError("");
    try {
      const result = await getAccountChecks();
      const contents = serializePrivacyExport(result.checks, "account");
      const blob = new Blob([contents], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url; anchor.download = `trustlens-account-export-${new Date().toISOString().slice(0,10)}.json`;
      document.body.appendChild(anchor); anchor.click(); anchor.remove(); URL.revokeObjectURL(url);
    } catch { setExportError(t.exportFailed); }
    finally { setExportBusy(false); }
  }
  return <main className={styles.page}><div className={styles.card}>
    <label>{t.language} <select value={language} onChange={e => setLanguage(e.target.value as AppLanguage)}><option>English</option><option>Tamil</option><option>Hindi</option></select></label>
    <a className={styles.back} href="/">{t.back}</a><div className={styles.brand}>◈ TrustLens</div>
    <div className={styles.avatar}>{(user.displayName || user.email).slice(0, 1).toUpperCase()}</div>
    <h1>{t.profile}</h1><p className={styles.sub}>{t.signedIn}</p>
    <div className={styles.field}><small>{t.displayName}</small><strong>{user.displayName || t.notSet}</strong></div>
    <div className={styles.field}><small>{t.email}</small><strong>{user.email}</strong></div>
    <div className={styles.field}><small>{t.role}</small><strong>{user.role}</strong></div>
    <div className={styles.info}>{t.accountPrivacy}</div>
    <button onClick={() => navigate("/")}>{t.openChecker}</button>
    <button className={styles.secondary} onClick={() => navigate("/?tab=history")}>{t.history}</button>
    <section className={styles.field}><strong>{t.exportTitle}</strong><p>{t.exportExplain}</p><button className={styles.secondary} disabled={exportBusy} onClick={() => void exportAccountHistory()}>{exportBusy ? t.exporting : t.exportButton}</button>{exportError && <div className={styles.error} role="alert">{exportError}</div>}</section>
    <button className={styles.secondary} onClick={() => navigate("/?tab=privacy")}>{t.privacy}</button>
    <button className={styles.secondary} onClick={async () => { if (confirm(t.signOutConfirm)) { await logout(); navigate("/"); } }}>{t.signOut}</button>
    <section className={styles.danger}><h2>{t.deleteAccount}</h2><p>{t.deleteExplain}</p>
      <label htmlFor="deletePassword">{t.confirmPassword}</label>
      <input id="deletePassword" type="password" autoComplete="current-password" value={deletePassword} onChange={e => { setDeletePassword(e.target.value); setDeleteError(""); }} />
      <button className={styles.dangerButton} disabled={!deletePassword || deleteBusy} onClick={async () => {
        if (!confirm(t.deleteConfirm)) return;
        setDeleteBusy(true); setDeleteError("");
        try { await postAccountDelete({ password: deletePassword }); window.location.assign("/"); }
        catch (e) { setDeleteError(t.deleteFailed); }
        finally { setDeleteBusy(false); }
      }}>{deleteBusy ? t.deleting : t.deletePermanent}</button>
      {deleteError && <div className={styles.error} role="alert">{deleteError}</div>}
    </section>
  </div></main>;
}

