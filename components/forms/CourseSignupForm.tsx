"use client";

import { useEffect, useState, type FormEvent } from "react";
import { isValidPhone, sendForm } from "@/lib/forms";
import {
  Field,
  FormError,
  FormSuccess,
  Honeypot,
  SubmitButton,
  inputClass,
} from "@/components/forms/fields";

type Option = { id: string; label: string };
type Errors = Partial<Record<"name" | "phone" | "email" | "course", string>>;

/** Pre-select a course from a "#register-<course id>" link. */
const HASH_PREFIX = "#register-";

/** Course sign-up: name, phone, email, course. */
export function CourseSignupForm({ courses }: { courses: Option[] }) {
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [course, setCourse] = useState("");

  useEffect(() => {
    const pick = () => {
      const h = window.location.hash;
      if (!h.startsWith(HASH_PREFIX)) return;
      const id = h.slice(HASH_PREFIX.length);
      const match = courses.find((c) => c.id === id);
      if (match) setCourse(match.label);
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, [courses]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get("_honey")) return setState("done");

    const v = (k: string) => String(fd.get(k) ?? "").trim();
    const next: Errors = {};
    if (!v("name")) next.name = "Please enter your name.";
    if (!isValidPhone(v("phone"))) next.phone = "Please enter a valid phone number.";
    if (!/^\S+@\S+\.\S+$/.test(v("email"))) next.email = "Please enter a valid email.";
    if (!v("course")) next.course = "Please choose a course.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setState("busy");
    const res = await sendForm(`Course sign-up: ${v("course")} (${v("name")})`, {
      Form: "Train with Airborne: course sign-up",
      Name: v("name"),
      Phone: v("phone"),
      Email: v("email"),
      Course: v("course"),
    });
    setState(res.ok ? "done" : "error");
  }

  if (state === "done") {
    return (
      <FormSuccess
        title="You're on the list."
        body="Thanks for signing up. The Airborne team will call you with the next steps to confirm your place."
      />
    );
  }

  const err = (k: keyof Errors) =>
    errors[k] ? { "aria-invalid": true, "aria-describedby": `cs-${k}-error` } : {};

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-6 sm:grid-cols-2">
      <Honeypot />
      <Field label="Name" htmlFor="cs-name" error={errors.name}>
        <input id="cs-name" name="name" autoComplete="name" className={inputClass} {...err("name")} />
      </Field>
      <Field label="Phone" htmlFor="cs-phone" error={errors.phone}>
        <input
          id="cs-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+91"
          className={inputClass}
          {...err("phone")}
        />
      </Field>
      <Field label="Email" htmlFor="cs-email" error={errors.email}>
        <input
          id="cs-email"
          name="email"
          type="email"
          autoComplete="email"
          className={inputClass}
          {...err("email")}
        />
      </Field>
      <Field label="Course" htmlFor="cs-course" error={errors.course}>
        <select
          id="cs-course"
          name="course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          className={inputClass}
          {...err("course")}
        >
          <option value="" disabled>
            Choose a course
          </option>
          {courses.map((c) => (
            <option key={c.id} value={c.label}>
              {c.label}
            </option>
          ))}
        </select>
      </Field>
      <div className="flex flex-col items-start gap-4 sm:col-span-2">
        {state === "error" && <FormError />}
        <SubmitButton busy={state === "busy"}>Sign up</SubmitButton>
      </div>
    </form>
  );
}
