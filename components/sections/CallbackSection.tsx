import { Shell, Eyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { CallbackForm } from "@/components/forms/CallbackForm";
import { WhatsAppButton } from "@/components/ui/ContactButtons";
import { callback } from "@/lib/content";
import { siteConfig, telHref, waHref } from "@/lib/site-config";

/** "Request a Call Back" block: copy + direct numbers on the left, form right. */
export function CallbackSection({
  id = "call-back",
  tone = "surface",
}: {
  id?: string;
  tone?: "canvas" | "surface";
}) {
  return (
    <section id={id} className={`${tone === "surface" ? "bg-surface" : "bg-canvas"} scroll-mt-24 py-section`}>
      <Shell>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <Eyebrow>{callback.eyebrow}</Eyebrow>
            <h2 className="headline mt-6 text-display-md text-ink">{callback.title}</h2>
            <p className="mt-5 max-w-prose leading-relaxed text-muted">{callback.body}</p>

            <div className="mt-8 border-t border-ink/12 pt-6">
              <p className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-ink/50">
                Or call us
              </p>
              <ul className="mt-3 space-y-1.5">
                {siteConfig.contact.phones.map((p) => (
                  <li key={p}>
                    <a
                      href={telHref(p)}
                      className="font-display text-2xl text-ink transition-colors hover:text-teal"
                    >
                      {p}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-6 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-ink/50">
                Studio WhatsApp
              </p>
              <ul className="mt-3 space-y-1.5 text-[0.98rem]">
                {[siteConfig.locations.lowerParel, siteConfig.locations.mazgaon].map((l) => (
                  <li key={l.name}>
                    <span className="text-muted">{l.name}: </span>
                    <a
                      href={waHref(l.phone)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-ink transition-colors hover:text-teal"
                    >
                      {l.phone}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <WhatsAppButton />
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.06}>
            <CallbackForm />
          </Reveal>
        </div>
      </Shell>
    </section>
  );
}
