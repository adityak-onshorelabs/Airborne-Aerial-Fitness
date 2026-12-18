"use client";

import { useState, type FormEvent } from "react";
import { callback } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";
import { isValidPhone, sendForm } from "@/lib/forms";
import {
  Field,
  FormError,
  FormSuccess,
  Honeypot,
  SubmitButton,
  inputClass,
} from "@/components/forms/fields";

const STUDIOS = [siteConfig.locations.mazgaon.name, siteConfig.locations.lowerParel.name];

type Errors = Partial<Record<"name" | "phone" | "email" | "studio" | "interest", string>>;

/** "Request a Call Back": name, phone, email (optional), studio, interest, message. */
export function CallbackForm({ defaultInterest }: { defaultInterest?: string }) {
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get("_honey")) return setState("done");

    const v = (k: string) => String(fd.get(k) ?? "").trim();
    const next: Errors = {};
    if (!v("name")) next.name = "Please enter your name.";
    if (!isValidPhone(v("phone"))) next.phone = "Please enter a valid phone number.";
    if (v("email") && !/^\S+@\S+\.\S+$/.test(v("email")))
      next.email = "Please enter a valid email, or leave it blank.";
    if (!v("studio")) next.studio = "Please choose a studio.";
    if (!v("interest")) next.interest = "Please choose what you're interested in.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setState("busy");
    const res = await sendForm(`Call back request: ${v("name")} (${v("studio")})`, {
      Form: "Request a Call Back",
      Name: v("name"),
      Phone: v("phone"),
      Email: v("email") || "(not given)",
      Studio: v("studio"),
      "Interested in": v("interest"),
      Message: v("message") || "(none)",
    });
    setState(res.ok ? "done" : "error");
  }

  if (state === "done") {
    return (
      <FormSuccess
        title="Thank you."
        body="We've got your request. Someone from the Airborne team will call you back shortly."
      />
    );
  }

  const err = (k: keyof Errors) =>
    errors[k] ? { "aria-invalid": true, "aria-describedby": `cb-${k}-error` } : {};

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-6 sm:grid-cols-2">
      <Honeypot />
      <Field label="Name" htmlFor="cb-name" error={errors.name}>
        <input id="cb-name" name="name" autoComplete="name" className={inputClass} {...err("name")} />
      </Field>
      <Field label="Phone" htmlFor="cb-phone" error={errors.phone}>
        <input
          id="cb-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+91"
          className={inputClass}
          {...err("phone")}
        />
      </Field>
      <Field label="Email" htmlFor="cb-email" optional error={errors.email} className="sm:col-span-2">
        <input
          id="cb-email"
          name="email"
          type="email"
          autoComplete="email"
          className={inputClass}
          {...err("email")}
        />
      </Field>

      <fieldset className="sm:col-span-1">
        <legend className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-ink/60">
          Studio
        </legend>
        <div className="mt-2 flex gap-3" {...err("studio")}>
          {STUDIOS.map((s) => (
            <label
              key={s}
              className="flex flex-1 cursor-pointer items-center gap-2.5 border border-ink/20 bg-canvas px-4 py-3 text-[0.95rem] text-ink transition-colors has-[:checked]:border-teal has-[:checked]:bg-teal/[0.07]"
            >
              <input type="radio" name="studio" value={s} className="accent-teal" />
              {s}
            </label>
          ))}
        </div>
        {errors.studio && (
          <p id="cb-studio-error" className="mt-1.5 text-[0.82rem] text-red-700">
            {errors.studio}
          </p>
        )}
      </fieldset>

      <Field label="Interested in" htmlFor="cb-interest" error={errors.interest}>
        <select
          id="cb-interest"
          name="interest"
          defaultValue={defaultInterest ?? ""}
          className={inputClass}
          {...err("interest")}
        >
          <option value="" disabled>
            Choose a class
          </option>
          {callback.interests.map((i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Message" htmlFor="cb-message" optional className="sm:col-span-2">
        <textarea id="cb-message" name="message" rows={4} className={inputClass} />
      </Field>

      <div className="flex flex-col items-start gap-4 sm:col-span-2">
        {state === "error" && <FormError />}
        <SubmitButton busy={state === "busy"}>Request a Call Back</SubmitButton>
      </div>
    </form>
  );
}
