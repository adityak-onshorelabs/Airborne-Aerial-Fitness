import type { Metadata } from "next";
import {
  EditorialHero,
  EditorialSection,
} from "@/components/editorial/kit";
import { FinalCta } from "@/components/sections/FinalCta";
import { FaqList } from "@/components/editorial/FaqList";
import { IMG } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "FAQ — Aerial Fitness, Answered",
  description:
    "Do you need experience? Is aerial safe? What should you wear? Everything you want to know before your first Airborne session in Mumbai.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <EditorialHero
        index="07"
        kicker="Good to Know"
        title={
          <>
            Questions,
            <br />
            answered
          </>
        }
        lede="Everything worth knowing before your first session. For prices and class timings, download the Airborne app or chat with us on WhatsApp."
        image={IMG.aerialDetail}
        imageAlt="An inverted aerial split on the hammock at Airborne"
        caption="Aerial · Airborne"
      />

      <EditorialSection index="08" label="The answers" title="Before you fly.">
        <FaqList />
      </EditorialSection>

      <FinalCta />
    </>
  );
}
