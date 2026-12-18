import React, { useState } from "react";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
  useForm,
} from "./Form";
import { Input } from "./Input";
import { Button } from "./Button";
import styles from "./PasswordResetForm.module.css";
import {
  schema as requestSchema,
  postRequestPasswordReset,
} from "../endpoints/auth/request_password_reset_POST.schema";
import { postResetPassword } from "../endpoints/auth/reset_password_POST.schema";
import type { AppLanguage } from "../helpers/appTranslations";
import { getAuthTranslations } from "../helpers/authTranslations";

// The schema is created inside the component so validation messages follow the selected language.

interface PasswordResetFormProps {
  className?: string;
  defaultEmail?: string;
  /** Called after the password was changed (e.g. go back to the login form). */
  onDone: () => void;
  onCancel: () => void;
  language?: AppLanguage;
}

export const PasswordResetForm: React.FC<PasswordResetFormProps> = ({
  className,
  defaultEmail = "",
  onDone,
  onCancel,
  language = "English",
}) => {
  const t = getAuthTranslations(language);
  const codeSchema = z.object({
    code: z.string().trim().min(1, t.passwordCodeRequired),
    newPassword: z.string().min(8, t.passwordMinLength),
    confirmPassword: z.string().min(1, t.passwordRepeatRequired),
  });
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const emailForm = useForm({
    defaultValues: { email: defaultEmail },
    schema: requestSchema,
  });
  const codeForm = useForm({
    defaultValues: { code: "", newPassword: "", confirmPassword: "" },
    schema: codeSchema,
  });

  const sendCode = async (email: string) => {
    setError(null);
    setIsLoading(true);
    try {
      await postRequestPasswordReset({ email });
      setSentTo(email);
    } catch (err) {
      setError(t.resetSendError);
    } finally {
      setIsLoading(false);
    }
  };

  const resetPassword = async (data: z.infer<typeof codeSchema>) => {
    if (!sentTo) return;
    if (data.newPassword !== data.confirmPassword) {
      setError(t.mismatch);
      return;
    }
    setError(null);
    setIsLoading(true);
    try {
      await postResetPassword({
        email: sentTo,
        code: data.code,
        newPassword: data.newPassword,
      });
      onDone();
    } catch (err) {
      setError(t.resetError);
    } finally {
      setIsLoading(false);
    }
  };

  if (!sentTo) {
    return (
      <Form {...emailForm}>
        <form
          onSubmit={emailForm.handleSubmit((data) => sendCode(data.email))}
          className={`${styles.form} ${className || ""}`}
        >
          <p className={styles.intro} role="status" aria-live="polite">
            {t.resetIntro}
          </p>
          {error && <div className={styles.errorMessage} role="alert" aria-live="assertive">{error}</div>}
          <FormItem name="email">
            <FormLabel>{t.email}</FormLabel>
            <FormControl>
              <Input
                type="email"
                autoComplete="email"
                placeholder="your@email.com"
                disabled={isLoading}
                value={emailForm.values.email}
                onChange={(e) =>
                  emailForm.setValues((prev) => ({ ...prev, email: e.target.value }))
                }
              />
            </FormControl>
            <FormMessage />
          </FormItem>
          <Button type="submit" disabled={isLoading} className={styles.submitButton}>
            {isLoading ? t.sending : t.sendCode}
          </Button>
          <button type="button" className={styles.linkButton} onClick={onCancel}>
            {t.backLogin}
          </button>
        </form>
      </Form>
    );
  }

  return (
    <Form {...codeForm}>
      <form
        onSubmit={codeForm.handleSubmit(resetPassword)}
        className={`${styles.form} ${className || ""}`}
      >
        <p className={styles.intro} role="status" aria-live="polite">
          {t.resetSent} {sentTo}. {t.resetCodeExpiry}
        </p>
        {error && <div className={styles.errorMessage} role="alert" aria-live="assertive">{error}</div>}
        <FormItem name="code">
          <FormLabel>{t.code}</FormLabel>
          <FormControl>
            <Input
              inputMode="numeric"
              autoComplete="one-time-code"
              placeholder="12345678"
              disabled={isLoading}
              value={codeForm.values.code}
              onChange={(e) =>
                codeForm.setValues((prev) => ({ ...prev, code: e.target.value }))
              }
            />
          </FormControl>
          <FormMessage />
        </FormItem>
        <FormItem name="newPassword">
          <FormLabel>{t.newPassword}</FormLabel>
          <FormControl>
            <Input
              type="password"
              autoComplete="new-password"
              disabled={isLoading}
              value={codeForm.values.newPassword}
              onChange={(e) =>
                codeForm.setValues((prev) => ({ ...prev, newPassword: e.target.value }))
              }
            />
          </FormControl>
          <FormMessage />
        </FormItem>
        <FormItem name="confirmPassword">
          <FormLabel>{t.confirmPassword}</FormLabel>
          <FormControl>
            <Input
              type="password"
              autoComplete="new-password"
              disabled={isLoading}
              value={codeForm.values.confirmPassword}
              onChange={(e) =>
                codeForm.setValues((prev) => ({
                  ...prev,
                  confirmPassword: e.target.value,
                }))
              }
            />
          </FormControl>
          <FormMessage />
        </FormItem>
        <Button type="submit" disabled={isLoading} className={styles.submitButton}>
          {isLoading ? t.saving : t.savePassword}
        </Button>
        <button
          type="button"
          className={styles.linkButton}
          disabled={isLoading}
          onClick={() => sendCode(sentTo)}
        >
          {t.resendCode}
        </button>
        <button type="button" className={styles.linkButton} onClick={onCancel}>
          {t.backLogin}
        </button>
      </form>
    </Form>
  );
};

