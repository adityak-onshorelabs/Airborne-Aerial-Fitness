"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import type { ClassType } from "@/lib/zuno-format";

// Display order: same as the app's "Explore Classes" carousel. Any class the
// backend adds that isn't listed here is appended in its original order.
const ORDER = [
  "Aerial Fitness",
  "Aerial Silk & Hoop",
  "Dance Fitness",
  "Functional Training",
  "Kids Aerial Fitness",
  "Mat Pilates",
  "Trampoline Fitness",
  "Yoga",
];

function ordered(types: ClassType[]): ClassType[] {
  const known = ORDER.map((n) => types.find((t) => t.name === n)).filter(
    (t): t is ClassType => Boolean(t),
  );
  const extra = types.filter((t) => !ORDER.includes(t.name));
  return [...known, ...extra];
}

/**
 * Per-class description panel: pick a class, see who it's for and what it
 * covers. No prices, packages or timings — the `actions` slot carries the
 * "Download the App" / "Chat on WhatsApp" buttons instead. Icons are passed in
 * pre-rendered (server) so this client component stays light.
 */
export function ClassDetails({
  classTypes,
  icons,
  actions,
  note,
}: {
  classTypes: ClassType[];
  /** class name → rendered icon artwork. */
  icons: Record<string, ReactNode>;
  actions: ReactNode;
  note: string;
}) {
  const list = useMemo(() => ordered(classTypes), [classTypes]);
  const [active, setActive] = useState(list[0]?.name ?? "");
  const ct = list.find((c) => c.name === active);

  return (
    <div>
      <Reveal>
        <div
          role="tablist"
          aria-label="Class"
          className="-mx-5 flex gap-2.5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {list.map((c) => {
            const on = c.name === active;
            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={on}
                aria-controls="class-panel"
                onClick={() => setActive(c.name)}
                className={`shrink-0 whitespace-nowrap rounded-pill border px-4 py-2 font-sans text-[0.78rem] font-medium tracking-[0.02em] transition-colors duration-200 ${
                  on
                    ? "border-teal bg-teal text-[#04201f]"
                    : "border-line text-muted hover:border-ink/40 hover:text-ink"
                }`}
              >
                {c.name}
              </button>
            );
          })}
        </div>
      </Reveal>

      {ct && (
        <div
          id="class-panel"
          role="tabpanel"
          className="mt-10 grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-12"
        >
          <div className="min-w-0 lg:col-span-4">
            <div className="flex aspect-[16/10] items-center justify-center bg-canvas ring-1 ring-inset ring-ink/15 sm:aspect-[3/2] lg:aspect-[4/5]">
              {icons[ct.name]}
            </div>
          </div>

          <div className="min-w-0 lg:col-span-8">
            <span className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-teal">
              {ct.ageGroup}
            </span>
            <h3 className="mt-3 font-display text-4xl text-ink">{ct.name}</h3>
            {ct.descriptionPoints.length > 0 && (
              <ul className="mt-6 grid gap-x-10 gap-y-3 sm:grid-cols-2">
                {ct.descriptionPoints.map((p) => (
                  <li
                    key={p}
                    className="flex gap-3 border-t border-ink/10 pt-3 text-[0.95rem] leading-snug text-ink"
                  >
                    <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-teal" />
                    {p}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-10 border-t border-ink/12 pt-6">
              <p className="max-w-prose text-[0.92rem] leading-relaxed text-muted">
                {note}
              </p>
              <div className="mt-5">{actions}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
