"use client";

import { useEffect, useRef, useState, type SubmitEvent } from "react";
import type { Locale } from "@/i18n/locales";
import { SUBJECTS, supportFormCopy, type FieldName } from "@/i18n/support-form";
import styles from "./support.module.css";

const fields = [
  { name: "firstName", maxLength: 80, autoComplete: "given-name" },
  { name: "lastName", maxLength: 80, autoComplete: "family-name" },
  { name: "username", maxLength: 80, autoComplete: "off" },
  { name: "email", maxLength: 254, autoComplete: "email" },
  { name: "subject", maxLength: 200, autoComplete: "off" },
  { name: "message", maxLength: 5000, autoComplete: "off" },
] as const satisfies readonly { name: FieldName; maxLength: number; autoComplete: string }[];

type FieldErrors = Partial<Record<FieldName, string>>;
type Status = "idle" | "submitting" | "success" | "error";

/** Minutes to wait before retrying, or null when the server gave no usable time. */
function retryMinutes(response: Response, fallbackSeconds: unknown) {
  const seconds = Number(response.headers.get("Retry-After") ?? fallbackSeconds);
  return Number.isFinite(seconds) && seconds > 0 ? Math.ceil(seconds / 60) : null;
}

export default function SupportForm({ locale }: { locale: Locale }) {
  const copy = supportFormCopy[locale];
  const [status, setStatus] = useState<Status>("idle");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [errorMessage, setErrorMessage] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);
  const pendingRef = useRef(false);

  useEffect(() => {
    if (status === "success" || status === "error") resultRef.current?.focus();
  }, [status, errorMessage, fieldErrors]);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pendingRef.current) return;
    const form = event.currentTarget;
    const formData = new FormData(form);
    const values = Object.fromEntries(
      fields.map(({ name }) => [name, String(formData.get(name) ?? "").trim()]),
    ) as Record<FieldName, string>;
    const errors: FieldErrors = {};
    for (const field of fields) {
      if (field.name !== "username" && !values[field.name]) {
        errors[field.name] = copy.required[field.name];
      }
    }
    setFieldErrors(errors);
    if (Object.keys(errors).length) {
      setErrorMessage(copy.checkFields);
      setStatus("error");
      return;
    }

    pendingRef.current = true;
    setStatus("submitting");
    setErrorMessage("");
    try {
      const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.trim().replace(/\/+$/, "");
      if (!apiBaseUrl) throw new Error("Support API is not configured");
      const response = await fetch(`${apiBaseUrl}/support`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // No header means English. Leaving it out keeps the English form working
          // even with a backend that doesn't allow this header through CORS yet.
          ...(locale !== "en" && { "X-SRVN-Language": locale }),
        },
        body: JSON.stringify({ ...values, username: values.username || undefined }),
      });
      if (response.status === 202) {
        setStatus("success");
        return;
      }
      const body = await response.json().catch(() => null);
      if (response.status === 422) {
        const validationErrors = body?.errors?.json;
        const nextErrors: FieldErrors = {};
        for (const { name } of fields) {
          const messages = validationErrors?.[name];
          if (Array.isArray(messages) && typeof messages[0] === "string") {
            nextErrors[name] = messages[0];
          }
        }
        setFieldErrors(nextErrors);
        setErrorMessage(copy.checkDetails);
      } else if (response.status === 429) {
        setErrorMessage(copy.tooMany(retryMinutes(response, body?.retry_after_seconds)));
      } else if (response.status === 503) {
        setErrorMessage(copy.unavailable(retryMinutes(response, body?.retry_after_seconds)));
      } else {
        setErrorMessage(copy.failed);
      }
      setStatus("error");
    } catch {
      setErrorMessage(copy.unconfirmed);
      setStatus("error");
    } finally {
      pendingRef.current = false;
    }
  }

  if (status === "success") {
    return (
      <div className={styles.success} role="status" tabIndex={-1} ref={resultRef}>
        <h2 className={styles.successTitle}>{copy.successTitle}</h2>
        <p>{copy.successText}</p>
      </div>
    );
  }

  const submitting = status === "submitting";
  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
      aria-label={copy.formLabel}
      aria-busy={submitting}
    >
      <p className={styles.note}>{copy.note}</p>
      <div className={styles.fields}>
        {fields.map((field) => {
          const error = fieldErrors[field.name];
          const inputProps = {
            id: `support-${field.name}`,
            name: field.name,
            required: field.name !== "username",
            autoComplete: field.autoComplete,
            disabled: submitting,
            "aria-invalid": error ? true : undefined,
            "aria-describedby": error ? `support-${field.name}-error` : undefined,
            className: styles.input,
          };
          return (
            <div
              key={field.name}
              className={field.name === "subject" || field.name === "message" ? styles.wide : undefined}
            >
              <label className={styles.label} htmlFor={inputProps.id}>
                {copy.labels[field.name]}
                {field.name === "username" && <span className={styles.optional}> {copy.optional}</span>}
              </label>
              {field.name === "subject" ? (
                <select {...inputProps} defaultValue="General question">
                  {SUBJECTS.map((subject) => (
                    <option key={subject} value={subject}>{copy.subjects[subject]}</option>
                  ))}
                </select>
              ) : field.name === "message" ? (
                <textarea
                  {...inputProps}
                  maxLength={field.maxLength}
                  rows={6}
                  placeholder={copy.messagePlaceholder}
                />
              ) : (
                <input
                  {...inputProps}
                  maxLength={field.maxLength}
                  type={field.name === "email" ? "email" : "text"}
                  autoCapitalize={field.name === "email" || field.name === "username" ? "none" : "sentences"}
                  spellCheck={field.name === "email" || field.name === "username" ? false : undefined}
                />
              )}
              {error && <p id={`support-${field.name}-error`} className={styles.error}>{error}</p>}
            </div>
          );
        })}
      </div>
      {status === "error" && (
        <div className={styles.errorSummary} role="alert" tabIndex={-1} ref={resultRef}>
          {errorMessage}
        </div>
      )}
      <button className={styles.button} type="submit" disabled={submitting}>
        {submitting ? copy.sending : copy.send}
      </button>
    </form>
  );
}
