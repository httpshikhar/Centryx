import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { Mark, MarkerText } from "@/components/kokonutui/marker-text";
import { principles, team } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Centryx is a full-service IT studio in Noida and Los Angeles, combining strategy, design and engineering to build and look after digital products.",
};

const aboutStats = [
  { value: "28+", label: "Years of professional experience" },
  { value: "6", label: "Services under one roof" },
  { value: "12", label: "Case studies in the portfolio" },
  { value: "2", label: "Studios: Noida and Los Angeles" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Centryx"
        title="Innovating technology. Empowering businesses."
        description="At Centryx, we believe technology is the key to transforming ideas into impactful digital experiences. Our team of developers, designers and strategists delivers websites, mobile apps and software tailored to each business's goals."
        meta={[
          { label: "Experience", value: "28+ years of professional experience" },
          { label: "Services", value: "Six connected disciplines" },
          { label: "Studios", value: "Noida, India · Los Angeles, USA" },
        ]}
      />

      <section className="relative overflow-hidden bg-page text-fg">
        <div className="shell section-pad">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="eyebrow text-fg/70">Who we are</p>
                <h2 className="headline mt-6 text-[clamp(2.45rem,4.5vw,4.4rem)]">
                  One partner from first idea to long-term impact.
                </h2>
              </Reveal>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal delay={0.05}>
                <MarkerText className="text-[clamp(1.35rem,2vw,1.85rem)] font-medium leading-[1.45] tracking-[-0.02em] text-fg">
                  We blend{" "}
                  <Mark type="underline" color="var(--theme-ember)">
                    creativity, technical expertise
                  </Mark>{" "}
                  and strategic thinking to build digital products that last.
                </MarkerText>
              </Reveal>

              <Reveal delay={0.1}>
                <p className="body-copy mt-8">
                  Centryx is a full-service IT solutions company committed to building digital
                  experiences that matter. We focus on solutions that drive growth, engage users
                  and simplify operations, so every project earns its place in your business.
                </p>
              </Reveal>
              <Reveal delay={0.14}>
                <p className="body-copy mt-4">
                  Our client-centric approach and commitment to quality help businesses stay
                  ahead in a competitive digital landscape. With Centryx, your vision becomes a
                  measurable, lasting digital success.
                </p>
              </Reveal>

              <Reveal delay={0.18}>
                <dl className="mt-11 grid grid-cols-2 gap-8 border-t border-fg/15 pt-8 sm:grid-cols-4">
                  {aboutStats.map((stat) => (
                    <div key={stat.label}>
                      <dt className="sr-only">{stat.label}</dt>
                      <dd>
                        <span className="block text-4xl font-bold tracking-[-0.04em] text-fg sm:text-5xl">
                          {stat.value}
                        </span>
                        <span className="mt-2 block max-w-[11rem] text-sm leading-snug text-fg/65">
                          {stat.label}
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>

              <Reveal delay={0.2}>
                <Link href="/services" className="link-underline mt-10 text-base font-medium text-fg">
                  Explore our services
                  <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-fg/10 bg-panel text-fg">
        <div
          className="glow-cobalt pointer-events-none absolute -left-40 top-1/4 h-[34rem] w-[34rem] rounded-full"
          aria-hidden="true"
        />
        <div className="shell section-pad relative">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="eyebrow text-fg/70">How we work</p>
                <h2 className="headline mt-6 text-[clamp(2.45rem,4.8vw,4.8rem)]">
                  Good work comes from a good working relationship.
                </h2>
              </Reveal>
            </div>
            <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.08}>
              <p className="text-lg leading-relaxed text-fg/65">
                We keep the process simple and the expectations clear, so your team can stay
                focused on the business.
              </p>
            </Reveal>
          </div>

          <ol className="mt-14 border-t border-fg/15 sm:mt-20">
            {principles.map((principle, index) => (
              <li key={principle.title} className="border-b border-fg/15">
                <Reveal>
                  <div className="grid gap-4 py-7 sm:grid-cols-12 sm:items-start sm:gap-6 sm:py-8">
                    <span className="text-sm font-medium tabular-nums text-cobalt sm:col-span-1">
                      0{index + 1}
                    </span>
                    <h3 className="text-[clamp(1.5rem,2.5vw,2.2rem)] font-medium leading-tight tracking-[-0.03em] text-fg sm:col-span-5">
                      {principle.title}
                    </h3>
                    <p className="max-w-2xl text-base leading-relaxed text-fg/65 sm:col-span-6">
                      {principle.body}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-page text-fg">
        <div className="shell section-pad">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="eyebrow text-fg/70">Meet the team</p>
                <h2 className="headline mt-6 text-[clamp(2.45rem,4.8vw,4.8rem)]">
                  The minds behind our code and creativity.
                </h2>
              </Reveal>
            </div>
            <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.08}>
              <p className="text-lg leading-relaxed text-fg/65">
                Design, engineering, search and sales working together under one roof.
              </p>
            </Reveal>
          </div>

          <ul className="mt-14 grid gap-5 sm:grid-cols-2 sm:mt-20 lg:grid-cols-3 xl:grid-cols-5">
            {team.map((member, index) => {
              const initials = member.name
                .split(" ")
                .map((part) => part[0])
                .slice(0, 2)
                .join("");

              return (
                <li key={member.name}>
                  <Reveal delay={index * 0.05}>
                    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-fg/10 bg-panel p-6 transition-colors duration-300 hover:border-fg/25">
                      <span
                        className="flex size-14 items-center justify-center rounded-full border border-fg/15 bg-raised text-lg font-bold tracking-tight text-cobalt transition-colors duration-300 group-hover:border-cobalt group-hover:bg-cobalt group-hover:text-white"
                        aria-hidden="true"
                      >
                        {initials}
                      </span>
                      <span className="mt-8 text-xs font-medium uppercase tracking-[0.14em] text-fg/45">
                        Team 0{index + 1}
                      </span>
                      <h3 className="mt-2 text-xl font-medium tracking-tight text-fg">
                        {member.name}
                      </h3>
                      <p className="mt-1 text-sm leading-snug text-fg/60">{member.role}</p>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Got a project in mind? Let's build it together."
        description="From a new website to a custom platform, tell us what you have in mind. We will help you turn it into something clear, useful and built to last."
      />
    </>
  );
}
