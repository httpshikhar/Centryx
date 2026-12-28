import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Process } from "@/components/home/Process";
import { CtaBand } from "@/components/CtaBand";
import { services } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "End-to-end IT services from Centryx: website design and development, CMS websites, e-commerce, mobile apps, SEO and website maintenance.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Transforming ideas into powerful digital solutions."
        description="From website and mobile app development to e-commerce, CMS platforms and SEO, our expertise helps every project drive growth, improve engagement and deliver measurable results."
        meta={[
          { label: "Disciplines", value: "Six services under one roof" },
          { label: "Delivery", value: "Strategy, design and engineering together" },
          { label: "Support", value: "Maintenance and search after launch" },
        ]}
      />

      <section className="border-t border-fg/10 bg-panel text-fg">
        <div className="shell section-pad">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="eyebrow text-fg/70">What we do</p>
                <h2 className="headline mt-6 text-[clamp(2.45rem,4.8vw,4.8rem)]">
                  Six disciplines. One connected team.
                </h2>
              </Reveal>
            </div>
            <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.08}>
              <p className="text-lg leading-relaxed text-fg/65">
                Most projects need more than one skill. We bring strategy, design, engineering
                and growth together so nothing gets lost between vendors.
              </p>
              <Link
                href="/contact"
                className="link-underline mt-6 text-base font-medium text-fg"
              >
                Not sure where to start? Talk to us
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <ul className="mt-14 grid gap-5 sm:mt-20 md:grid-cols-2">
            {services.map((service, index) => (
              <li key={service.slug} className="min-w-0">
                <Reveal delay={(index % 2) * 0.06}>
                  <article className="group relative flex h-full flex-col rounded-3xl border border-fg/10 bg-page p-7 transition-[border-color,background-color] duration-300 hover:border-fg/25 sm:p-9">
                    <div className="flex items-start justify-between gap-4">
                      <span className="text-sm font-medium tabular-nums text-cobalt">
                        0{index + 1}
                      </span>
                      <span
                        className="flex size-10 items-center justify-center rounded-full border border-fg/20 text-fg transition-colors duration-300 group-hover:border-cobalt group-hover:bg-cobalt group-hover:text-white"
                        aria-hidden="true"
                      >
                        <ArrowUpRight size={18} />
                      </span>
                    </div>

                    <h3 className="mt-10 text-[clamp(1.65rem,2.7vw,2.35rem)] font-medium leading-[1.08] tracking-[-0.035em] text-fg">
                      <Link
                        href={service.path}
                        className="after:absolute after:inset-0 after:content-['']"
                      >
                        {service.name}
                      </Link>
                    </h3>

                    <p className="mt-4 max-w-xl text-base leading-relaxed text-fg/65">
                      {service.summary}
                    </p>

                    <ul className="mt-7 flex flex-wrap gap-2" aria-label={`${service.name} capabilities`}>
                      {service.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-fg/15 px-3 py-1.5 text-sm text-fg/70"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <span className="mt-9 inline-flex items-center gap-2 text-base font-medium text-fg">
                      Explore service
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </span>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Process />
      <CtaBand />
    </>
  );
}
