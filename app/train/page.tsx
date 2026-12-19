import type { Metadata } from "next";
import { EditorialHero, EditorialSection } from "@/components/editorial/kit";
import { CourseSignupForm } from "@/components/forms/CourseSignupForm";
import { RegisterLink } from "@/components/forms/RegisterLink";
import { KeyLabel } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { IconInstagram } from "@/components/ui/icons";
import { IMG } from "@/lib/content";
import { trainPage, visibleCourses, type Course } from "@/lib/courses";
import { siteConfig, telHref } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Train with Airborne — Aerial Fitness Teacher Training (WYA)",
  description:
    "Aerial Fitness Certified Teacher Training Courses by founder Zamina Ladiwala, accredited by the World Yoga Alliance (WYA). Aerial Fitness Level 1 and Level 2 at Airborne, Lower Parel, Mumbai.",
  alternates: { canonical: "/train" },
};

const label =
  "font-sans text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-ink/50";

function CourseCard({ c, n }: { c: Course; n: number }) {
  const facts = [
    { k: "Dates", v: c.dates },
    { k: "Time", v: c.time },
    { k: "Location", v: c.location },
    { k: "Hours", v: `${c.hours} hours` },
    ...(c.price ? [{ k: "Price", v: c.price }] : []),
  ];
  return (
    <article id={c.id} className="scroll-mt-28 border-t border-ink/12 pt-10">
      <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
        <span className="font-sans text-[0.72rem] font-semibold tabular-nums tracking-[0.2em] text-teal">
          {String(n).padStart(2, "0")}
        </span>
        <span className="rounded-pill bg-teal px-3 py-1 font-sans text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-[#04201f]">
          {c.level}
        </span>
      </div>
      <h3 className="headline mt-5 text-[clamp(2rem,4.5vw,3.25rem)] leading-[1] text-ink">
        {c.title}
      </h3>
      {c.subtitle && (
        <p className="mt-3 font-display text-xl text-muted">{c.subtitle}</p>
      )}

      <dl className="mt-8 grid grid-cols-2 gap-px border border-ink/12 bg-ink/12 lg:grid-cols-4">
        {facts.map((f) => (
          <div key={f.k} className="bg-canvas p-5">
            <dt className={label}>{f.k}</dt>
            <dd className="mt-2 text-[0.98rem] leading-snug text-ink">{f.v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-12">
        <div>
          <KeyLabel className="!text-ink">What&apos;s included</KeyLabel>
          <ul className="mt-4 space-y-2.5">
            {c.includes.map((i) => (
              <li key={i} className="flex gap-3 text-[0.95rem] leading-snug text-ink">
                <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-teal" />
                {i}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <KeyLabel className="!text-ink">Eligibility</KeyLabel>
          <ul className="mt-4 space-y-2.5">
            {c.eligibility.map((i) => (
              <li key={i} className="flex gap-3 text-[0.95rem] leading-snug text-ink">
                <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-teal" />
                {i}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <RegisterLink
          courseId={c.id}
          className="inline-flex min-h-[3rem] items-center justify-center rounded-pill border border-aqua bg-teal px-6 py-3 text-[0.94rem] font-medium text-[#04201f] transition-colors duration-300 hover:bg-deep-teal-2 hover:text-white"
        >
          Sign up for {c.title}
        </RegisterLink>
        {c.brochure && (
          <a
            href={c.brochure}
            download
            className="inline-flex min-h-[3rem] items-center justify-center gap-2 rounded-pill px-6 py-3 text-[0.94rem] font-medium text-ink ring-1 ring-inset ring-line transition-colors duration-300 hover:bg-ink hover:text-canvas"
          >
            <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth={1.8}>
              <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Download brochure (PDF)
          </a>
        )}
      </div>
    </article>
  );
}

export default function TrainPage() {
  const options = visibleCourses.map((c) => ({
    id: c.id,
    label: `${c.title} (${c.dates})`,
  }));

  return (
    <>
      <EditorialHero
        index="06"
        kicker={trainPage.hero.kicker}
        title={
          <>
            {trainPage.hero.title[0]}
            <br />
            {trainPage.hero.title[1]}
          </>
        }
        lede={trainPage.hero.lede}
        image={IMG.train}
        imageAlt="Founder Zamina Ladiwala in a seated aerial hammock pose"
        caption="Teacher training · Airborne"
      />

      <EditorialSection
        index="07"
        label="Upcoming courses"
        title="Aerial Fitness Certified Teacher Training"
        lede={trainPage.coursesIntro}
      >
        <div className="space-y-20">
          {visibleCourses.map((c, i) => (
            <Reveal key={c.id}>
              <CourseCard c={c} n={i + 1} />
            </Reveal>
          ))}
        </div>
      </EditorialSection>

      <section id="register" className="scroll-mt-24 bg-surface">
        <div className="mx-auto w-full max-w-shell px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-y-10 border-t border-ink/12 py-16 sm:py-20 lg:grid-cols-12 lg:gap-16 lg:py-24">
            <Reveal className="lg:col-span-5">
              <span className="flex items-center gap-3 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-ink/45">
                <span className="tabular-nums text-teal">08</span>
                <span aria-hidden className="h-3 w-px bg-ink/20" />
                Sign up
              </span>
              <h2 className="headline mt-6 text-display-md text-ink">
                {trainPage.signup.title}
              </h2>
              <p className="mt-5 max-w-prose leading-relaxed text-muted">
                {trainPage.signup.body}
              </p>

              <div className="mt-8 border-t border-ink/12 pt-6">
                <p className={label}>Questions about the courses?</p>
                <ul className="mt-4 space-y-2 text-[0.98rem]">
                  {siteConfig.contact.phones.map((p) => (
                    <li key={p}>
                      <a href={telHref(p)} className="font-display text-2xl text-ink transition-colors hover:text-teal">
                        {p}
                      </a>
                    </li>
                  ))}
                  <li className="pt-1">
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="text-ink underline-offset-4 transition-colors hover:text-teal hover:underline"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </li>
                  <li>
                    <a
                      href={siteConfig.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-ink transition-colors hover:text-teal"
                    >
                      <IconInstagram className="h-5 w-5" />
                      {siteConfig.social.instagramHandle}
                    </a>
                  </li>
                </ul>
              </div>
            </Reveal>
            <Reveal className="lg:col-span-7" delay={0.06}>
              <CourseSignupForm courses={options} />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
