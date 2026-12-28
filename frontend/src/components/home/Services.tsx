"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { services } from "@/data/site";
import { cn } from "@/lib/utils";

export function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return;
    }

    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-services-head]", {
          y: 26,
          autoAlpha: 0,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: section,
            start: "top 72%",
            once: true,
          },
        });

        gsap.from("[data-service-row]", {
          y: 26,
          autoAlpha: 0,
          duration: 0.8,
          ease: "expo.out",
          stagger: 0.07,
          scrollTrigger: {
            trigger: "[data-service-list]",
            start: "top 80%",
            once: true,
          },
        });
      });
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="scroll-mt-24 border-t border-fg/10 bg-panel text-fg"
    >
      <div className="shell section-pad">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow text-fg/70" data-services-head>
              What we do
            </p>
            <h2
              className="headline mt-6 text-[clamp(2.55rem,5vw,5rem)]"
              data-services-head
            >
              Six disciplines.
              <br />
              One connected team.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9" data-services-head>
            <p className="text-lg leading-relaxed text-fg/65">
              Most projects need more than one skill. We bring strategy, design, engineering and
              growth together so nothing gets lost between vendors.
            </p>
            <Link href="/services" className="link-underline mt-6 text-base font-medium text-fg">
              Explore all services
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-14 border-t border-fg/15 sm:mt-20" data-service-list>
          {services.map((service, index) => {
            const isActive = index === activeIndex;
            const panelId = `service-panel-${service.slug}`;
            const triggerId = `service-trigger-${service.slug}`;

            return (
              <article
                key={service.slug}
                className="service-row border-b border-fg/15"
                data-active={isActive}
                data-service-row
              >
                <h3>
                  <button
                    type="button"
                    id={triggerId}
                    aria-expanded={isActive}
                    aria-controls={panelId}
                    onClick={() => setActiveIndex(index)}
                    className="group grid w-full grid-cols-12 items-center gap-x-4 gap-y-2 py-7 text-left sm:py-8"
                  >
                    <span
                      className={cn(
                        "col-span-10 text-[clamp(1.65rem,3.4vw,3.15rem)] font-medium leading-[1.08] tracking-[-0.035em] transition-colors duration-300 sm:col-span-7",
                        isActive ? "text-fg" : "text-fg/60 group-hover:text-fg"
                      )}
                    >
                      {service.name}
                    </span>
                    <span className="hidden text-sm leading-snug text-fg/60 sm:col-span-4 sm:block">
                      {service.summary}
                    </span>
                    <span className="col-span-2 flex justify-end sm:col-span-1">
                      <span
                        className={cn(
                          "flex size-9 items-center justify-center rounded-full border transition-colors duration-300",
                          isActive
                            ? "border-fg bg-fg text-page"
                            : "border-fg/25 text-fg group-hover:border-fg"
                        )}
                      >
                        <Plus
                          size={18}
                          aria-hidden="true"
                          className={cn(
                            "transition-transform duration-300",
                            isActive && "rotate-45"
                          )}
                        />
                      </span>
                    </span>

                    {isActive ? null : (
                      <span className="col-span-12 text-base leading-relaxed text-fg/65 sm:hidden">
                        {service.summary}
                      </span>
                    )}
                  </button>
                </h3>

                {isActive ? (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className="service-detail"
                  >
                    <div className="grid gap-6 pb-9 sm:grid-cols-12 sm:gap-6 sm:pb-10">
                      <p className="text-base leading-relaxed text-fg/70 sm:col-span-6 sm:col-start-1 sm:text-lg">
                        {service.description}
                      </p>
                      <div className="sm:col-span-4 sm:col-start-9">
                        <ul className="flex flex-wrap gap-2" aria-label="Capabilities">
                          {service.tags.map((tag) => (
                            <li
                              key={tag}
                              className="rounded-full border border-fg/15 px-3 py-1.5 text-sm text-fg/75"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>
                        <Link
                          href={service.path}
                          className="link-underline mt-5 text-base font-medium text-fg"
                        >
                          Explore service
                          <ArrowUpRight size={17} aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
