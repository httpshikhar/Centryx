import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { caseStudies } from "@/data/site";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);

  if (!study) {
    return { title: "Case study not found" };
  }

  return {
    title: `${study.client} case study`,
    description: study.summary,
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);

  if (!study) {
    notFound();
  }

  const moreStudies = caseStudies.filter((item) => item.slug !== study.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={`Case study · ${study.sector}`}
        title={study.client}
        description={study.summary}
        back={{ href: "/work", label: "All case studies" }}
        meta={[
          { label: "Services", value: study.services },
          { label: "Tech stack", value: study.techStack.join(" · ") },
        ]}
      />

      <section className="bg-page pb-16 pt-10 text-fg sm:pb-20 sm:pt-14">
        <div className="shell">
          <Reveal>
            <figure className="overflow-hidden rounded-2xl border border-fg/10 bg-raised shadow-[0_30px_80px_var(--theme-card-shadow)] sm:rounded-3xl">
              <img
                src={study.image}
                alt={study.alt}
                width={1600}
                height={1000}
                loading="eager"
                fetchPriority="high"
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-fg/10 bg-panel text-fg">
        <div className="shell section-pad">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <Reveal>
                  <p className="eyebrow text-fg/70">About the project</p>
                  <h2 className="headline mt-6 text-[clamp(2.25rem,3.8vw,3.65rem)]">
                    What we built.
                  </h2>
                </Reveal>

                <Reveal delay={0.06}>
                  <h3 className="mt-10 text-xs font-medium uppercase tracking-[0.14em] text-fg/55">
                    Tech stack
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {study.techStack.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-fg/15 px-3 py-1.5 text-sm text-fg/75"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>

                {study.website ? (
                  <Reveal delay={0.1}>
                    <a
                      href={study.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline mt-8 text-base font-medium text-fg"
                    >
                      Visit website
                      <ExternalLink size={16} aria-hidden="true" />
                    </a>
                  </Reveal>
                ) : null}
              </div>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <Reveal>
                <p className="text-[clamp(1.3rem,2vw,1.75rem)] font-medium leading-[1.5] tracking-[-0.02em] text-fg">
                  {study.paragraphs[0]}
                </p>
              </Reveal>
              {study.paragraphs.slice(1).map((paragraph) => (
                <Reveal key={paragraph} delay={0.06}>
                  <p className="body-copy mt-7">{paragraph}</p>
                </Reveal>
              ))}

              <Reveal delay={0.1}>
                <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-fg/15 pt-8">
                  <p className="text-base text-fg/65">Have a similar project in mind?</p>
                  <Link href="/contact" className="link-underline text-base font-medium text-fg">
                    Start a conversation
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-page text-fg">
        <div className="shell section-pad">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <Reveal>
              <p className="eyebrow text-fg/70">More work</p>
              <h2 className="headline mt-6 text-[clamp(2.25rem,4.2vw,4.2rem)]">
                More case studies.
              </h2>
            </Reveal>
            <Reveal delay={0.06}>
              <Link href="/work" className="link-underline text-base font-medium text-fg">
                See all case studies
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {moreStudies.map((item, index) => (
              <Reveal key={item.slug} delay={index * 0.06}>
                <article className="h-full">
                  <Link href={item.path} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-fg/10 bg-raised">
                      <img
                        src={item.image}
                        alt={item.alt}
                        width={900}
                        height={675}
                        loading="lazy"
                        className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] motion-reduce:transition-none"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090d]/70 via-transparent to-transparent"
                        aria-hidden="true"
                      />
                      <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-[#08090d]/70 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.12em] text-white/90 backdrop-blur-md">
                        {item.sector}
                      </span>
                    </div>
                    <div className="mt-5 border-b border-fg/10 pb-5">
                      <h3 className="text-2xl font-medium tracking-tight text-fg">{item.client}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-fg/60">{item.services}</p>
                    </div>
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
