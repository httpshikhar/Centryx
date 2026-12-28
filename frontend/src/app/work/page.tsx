import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { WorkGrid } from "@/components/WorkGrid";
import { CtaBand } from "@/components/CtaBand";
import { caseStudies } from "@/data/site";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies from Centryx across education, hospitality, fintech, engineering, e-commerce and more. Twelve real projects built for real businesses.",
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title="Stories that define our expertise."
        description="We turn a brand's ideas into working digital products. These are twelve projects built with colleges, lodges, manufacturers, retailers and fintech teams."
        meta={[
          { label: "Projects", value: "12 case studies across 9 sectors" },
          { label: "Disciplines", value: "Web, CMS, e-commerce and app work" },
          { label: "Studios", value: "Noida, India · Los Angeles, USA" },
        ]}
      />

      <section className="relative overflow-hidden bg-page text-fg">
        <div className="blueprint pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="shell section-pad relative">
          <WorkGrid />
        </div>
      </section>

      <CtaBand
        eyebrow="Your project next"
        title="Have something similar in mind? Let's talk."
        description={`From a focused website to a larger platform, we scope every project around your goals. There are ${caseStudies.length} case studies here and plenty of room for the next one.`}
      />
    </>
  );
}
