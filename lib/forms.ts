/**
 * Website form delivery. Entries are emailed to siteConfig.forms.recipient via
 * FormSubmit (https://formsubmit.co), a no-backend form-to-email relay, so the
 * site stays static with no API keys.
 *
 * ONE-TIME SETUP: the first entry ever sent to a new recipient triggers an
 * "Activate Form" email to that inbox instead of being delivered. Someone with
 * access to the inbox must click it once; every entry after that arrives as a
 * normal email. To change where entries go, edit siteConfig.forms.recipient
 * (and activate again for the new address).
 */
import { siteConfig } from "@/lib/site-config";

export type FormResult = { ok: true } | { ok: false; error: string };

export async function sendForm(
  subject: string,
  fields: Record<string, string>,
): Promise<FormResult> {
  try {
    const res = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(siteConfig.forms.recipient)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...fields,
          _subject: subject,
          _template: "table",
          _captcha: "false",
        }),
      },
    );
    const data = (await res.json().catch(() => ({}))) as {
      success?: string | boolean;
      message?: string;
    };
    if (res.ok && String(data.success) === "true") return { ok: true };
    return { ok: false, error: data.message ?? `Request failed (${res.status})` };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Network error" };
  }
}

/** Loose Indian / international phone check: 10–15 digits, optional +. */
export function isValidPhone(v: string) {
  const digits = v.replace(/\D/g, "");
  return /^\+?[\d\s()-]+$/.test(v.trim()) && digits.length >= 10 && digits.length <= 15;
}
