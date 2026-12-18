"use client";

import type { ReactNode } from "react";
import { ScrollSmoother } from "@/lib/gsap/register";

/**
 * "Register" button on a course card: pre-selects the course in the sign-up
 * form (via the #register-<id> hash it listens for) and scrolls to the form.
 * ScrollSmoother intercepts native anchor jumps, so scroll through it when it
 * is running and fall back to scrollIntoView otherwise.
 */
export function RegisterLink({
  courseId,
  children,
  className = "",
}: {
  courseId: string;
  children: ReactNode;
  className?: string;
}) {
  const hash = `#register-${courseId}`;
  return (
    <a
      href={hash}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        history.replaceState(null, "", hash);
        window.dispatchEvent(new HashChangeEvent("hashchange"));
        const el = document.getElementById("register");
        if (!el) return;
        const smoother = ScrollSmoother.get();
        if (smoother) smoother.scrollTo(el, true, "top 96px");
        else el.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
    >
      {children}
    </a>
  );
}
