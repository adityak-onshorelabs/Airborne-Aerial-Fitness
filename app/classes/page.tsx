import type { Metadata } from "next";
import {
  EditorialHero,
  EditorialSection,
} from "@/components/editorial/kit";
import { FinalCta } from "@/components/sections/FinalCta";
import { CallbackSection } from "@/components/sections/CallbackSection";
import { ClassDetails } from "@/components/classes/ClassDetails";
import { ClassIcon } from "@/components/ui/ClassIcon";
import { ClassTags } from "@/components/ui/ClassTags";
import { ContactButtons } from "@/components/ui/ContactButtons";
import { KeyLabel } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { formats, classesFlow, pricesTimings, IMG } from "@/lib/content";
import { getClassTypes } from "@/lib/zuno";

export const metadata: Metadata = {
  title: "Classes — Pilates, Functional, Dance, Yoga & Aerial",
  description:
    "The complete Airborne studio: aerial silk and hoop, mat Pilates, functional training, dance fitness, trampoline, and yoga — every format held to the same premium standard.",
  alternates: { canonical: "/classes" },
};

export default async function ClassesPage() {
  const classTypes = await getClassTypes();
  const icons = Object.fromEntries(
    classTypes.map((c) => [
      c.name,
      <ClassIcon key={c.name} name={c.name} className="h-[58%] max-h-64" />,
    ]),
  );

  return (
    <>
      <EditorialHero
        index="02"
        kicker="The Complete Studio"
        title={
          <>
            More Ways
            <br />
            to Move
          </>
        }
        lede={formats.body}
        image={IMG.formats.silkHoop}
        imageAlt="An aerial hammock pose at the Airborne studio"
        caption="Aerial · Airborne"
      />

      {/* Each class, described. Prices, packages and timings are NOT shown on
          the site: the app and WhatsApp buttons take their place. */}
      <EditorialSection
        index="03"
        label="The Classes"
        title="Find your class"
        lede="Choose a class to see who it's for and what it covers."
        tone="surface"
      >
        <ClassDetails
          classTypes={classTypes}
          icons={icons}
          note={pricesTimings.body}
          actions={<ContactButtons />}
        />
      </EditorialSection>

      {/* Formats — numbered index with the client's class icons */}
      <EditorialSection
        index="04"
        label="Formats"
        title="The full range"
        lede="Nine disciplines, one standard."
      >
        <ul>
          {formats.items.map((f, i) => (
            <Reveal key={f.name}>
              <li className="group grid grid-cols-[auto,4.5rem,1fr] items-center gap-5 border-t border-ink/12 py-5 sm:grid-cols-[auto,6rem,1fr] sm:gap-8">
                <span className="font-sans text-[0.72rem] font-semibold tabular-nums tracking-[0.2em] text-teal">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex h-16 items-center justify-center sm:h-20">
                  <ClassIcon name={f.name} className="h-full" />
                </span>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                  <div>
                    <h3 className="font-display text-2xl text-ink sm:text-3xl">
                      {f.name}
                    </h3>
                    <ClassTags audience={f.audience} level={f.level} className="mt-2" />
                  </div>
                  <p className="max-w-md text-[0.95rem] leading-snug text-muted">
                    {f.line}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </EditorialSection>

      {/* How it works — 3 steps */}
      <EditorialSection
        index="05"
        label="How it works"
        title={classesFlow.title}
        lede={classesFlow.body}
        tone="surface"
        images={IMG.sessionShots}
        imagesAlt={[
          "A supported aerial lunge on the hammock",
          "A functional training squat with a medicine ball",
          "A yoga tree pose at the Airborne studio",
        ]}
      >
        <div className="grid gap-px border border-ink/12 bg-ink/12 sm:grid-cols-3">
          {classesFlow.steps.map((s) => (
            <Reveal key={s.n}>
              <div className="h-full bg-surface p-8">
                <span className="font-display text-5xl text-teal">{s.n}</span>
                <KeyLabel className="mt-6 !text-ink">{s.k}</KeyLabel>
                <p className="mt-2.5 leading-relaxed text-muted">{s.v}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </EditorialSection>

      {/* Levels */}
      <EditorialSection index="06" label="Levels" title={classesFlow.levels.title}>
        <div className="grid gap-x-12">
          {classesFlow.levels.items.map((lvl, i) => (
            <Reveal key={lvl.k}>
              <div className="grid grid-cols-[auto,1fr] items-baseline gap-6 border-t border-ink/12 py-7 sm:gap-12">
                <span className="font-display text-4xl leading-none text-ink/15">
                  0{i + 1}
                </span>
                <div className="sm:flex sm:items-baseline sm:justify-between sm:gap-10">
                  <KeyLabel className="!text-teal">{lvl.k}</KeyLabel>
                  <p className="mt-2 max-w-md leading-relaxed text-ink sm:mt-0">
                    {lvl.v}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </EditorialSection>

      <CallbackSection />

      <FinalCta />
    </>
  );
}
