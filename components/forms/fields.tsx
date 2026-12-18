"use client";

import type { ReactNode } from "react";
import { WhatsAppButton } from "@/components/ui/ContactButtons";
import { siteConfig, telHref } from "@/lib/site-config";

/**
 * Shared form building blocks in the Dossier language: hairline fields,
 * small uppercase labels, sharp corners, teal focus.
 */

const control =
  "mt-2 block w-full border border-ink/20 bg-canvas px-4 py-3 text-[0.98rem] text-ink placeholder:text-ink/35 transition-colors focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal aria-[invalid=true]:border-red-600";

export function Field({
  label,
  htmlFor,
  optional,
  error,
  children,
  className = "",
}: {
  label: string;
  htmlFor: string;
  optional?: boolean;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label
        htmlFor={htmlFor}
        className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-ink/60"
      >
        {label}
        {optional && (
          <span className="ml-2 normal-case tracking-normal text-ink/40">(optional)</span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} className="mt-1.5 text-[0.82rem] text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export const inputClass = control;

/** Honeypot: hidden from people, bots fill it in → the entry is dropped. */
export function Honeypot() {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Leave this empty
        <input type="text" name="_honey" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function SubmitButton({ busy, children }: { busy: boolean; children: ReactNode }) {
  return (
    <button
      type="submit"
      disabled={busy}
      className="inline-flex min-h-[3rem] items-center justify-center gap-2 rounded-pill border border-aqua bg-teal px-7 py-3 text-[0.94rem] font-medium text-[#04201f] transition-colors duration-300 hover:bg-deep-teal-2 hover:text-white disabled:cursor-wait disabled:opacity-60"
    >
      {busy ? "Sending…" : children}
    </button>
  );
}

export function FormSuccess({ title, body }: { title: string; body: string }) {
  return (
    <div role="status" className="border border-teal bg-teal/[0.06] p-8">
      <p className="font-display text-3xl text-ink">{title}</p>
      <p className="mt-3 max-w-prose leading-relaxed text-muted">{body}</p>
    </div>
  );
}

/** Shown when delivery fails: offer the direct routes instead. */
export function FormError() {
  const [p1] = siteConfig.contact.phones;
  return (
    <div role="alert" className="border border-red-700/40 bg-red-50 p-5 text-[0.92rem] leading-relaxed text-ink">
      Sorry, we couldn&apos;t send that just now. Please call us on{" "}
      <a href={telHref(p1)} className="font-medium underline">
        {p1}
      </a>{" "}
      or message us on WhatsApp.
      <div className="mt-4">
        <WhatsAppButton />
      </div>
    </div>
  );
}
