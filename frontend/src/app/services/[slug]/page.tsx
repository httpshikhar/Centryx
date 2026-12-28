import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { caseStudies, services } from "@/data/site";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return { title: "Service not found" };
  }

  return {
    title: service.name,
    description: service.description,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const serviceIndex = services.findIndex((item) => item.slug === service.slug);
  const otherServices = services.filter((item) => item.slug !== service.slug);
  const recentWork = caseStudies.slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={`Service 0${serviceIndex + 1} / 0${services.length}`}
        title={service.name}
        description={service.description}
        back={{ href: "/services", label: "All services" }}
        meta={[
          { label: "Included", value: service.tags.join(" · ") },
          { label: "Engagement", value: "Scoped after a short discovery conversation" },
          { label: "Next step", value: "Tell us what you are trying to achieve" },
        ]}
      />

      <section className="bg-page text-fg">
        <div className="shell section-pad">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <Reveal>
                  <p className="eyebrow text-fg/70">What&apos;s included</p>
                  <h2 className="headline mt-6 text-[clamp(2.35rem,4.4vw,4.25rem)]">
                    Built around how your business actually works.
                  </h2>
                </Reveal>
                <Reveal delay={0.06}>
                  <p className="body-copy mt-6">{service.overview[0]}</p>
                </Reveal>
                <Reveal delay={0.1}>
                  <p className="body-copy mt-4">{service.overview[1]}</p>
                </Reveal>
                <Reveal delay={0.14}>
                  <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Link
                      href="/contact"
                      className="link-underline text-base font-medium text-fg"
                    >
                      Start a conversation
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </Link>
                    <Link
                      href="/#process"
                      className="link-underline text-base font-medium text-fg/75 hover:text-fg"
                    >
                      How we work
                    </Link>
                  </div>
                </Reveal>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <ul className="grid gap-px overflow-hidden rounded-3xl border border-fg/10 bg-fg/10 sm:grid-cols-2">
                {service.highlights.map((highlight, index) => (
                  <li key={highlight.title} className="bg-panel">
                    <Reveal className="h-full" delay={(index % 2) * 0.05}>
                      <article className="flex h-full flex-col p-6 sm:p-7">
                        <span className="text-sm font-medium tabular-nums text-cobalt">
                          0{index + 1}
                        </span>
                        <h3 className="mt-5 text-xl font-medium leading-tight tracking-[-0.025em] text-fg">
                          {highlight.title}
                        </h3>
                        <p className="mt-2.5 text-base leading-relaxed text-fg/65">
                          {highlight.body}
                        </p>
                      </article>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-fg/10 bg-panel text-fg">
        <div className="shell section-pad">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <Reveal>
              <p className="eyebrow text-fg/70">Recent work</p>
              <h2 className="headline mt-6 max-w-[16ch] text-[clamp(2.35rem,4.4vw,4.4rem)]">
                Work from the studio.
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
            {recentWork.map((study, index) => (
              <Reveal key={study.slug} delay={index * 0.06}>
                <article className="h-full">
                  <Link href={study.path} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-fg/10 bg-raised">
                      <img
                        src={study.image}
                        alt={study.alt}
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
                        {study.sector}
                      </span>
                    </div>
                    <div className="mt-5 border-b border-fg/10 pb-5">
                      <h3 className="text-2xl font-medium tracking-tight text-fg">{study.client}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-fg/60">{study.services}</p>
                    </div>
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-page pb-16 text-fg sm:pb-20">
        <div className="shell pt-16 sm:pt-20">
          <Reveal>
            <p className="eyebrow text-fg/70">Keep exploring</p>
            <h2 className="headline mt-6 text-[clamp(2.2rem,3.8vw,3.6rem)]">
              Other services.
            </h2>
          </Reveal>
          <ul className="mt-10 grid border-t border-fg/15 sm:grid-cols-2 lg:grid-cols-3">
            {otherServices.map((item) => (
              <li key={item.slug} className="border-b border-fg/15 sm:odd:pr-6 lg:odd:pr-0">
                <Link
                  href={item.path}
                  className="group flex items-center justify-between gap-4 py-5 text-lg font-medium tracking-[-0.02em] text-fg/80 transition-colors hover:text-fg sm:text-xl"
                >
                  {item.name}
                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="shrink-0 text-fg/45 transition-colors group-hover:text-cobalt"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        description={`Tell us what you need from ${service.name.toLowerCase()} and we will tell you honestly what it takes.`}
      />
    </>
  );
}
