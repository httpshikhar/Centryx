"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { Mark, MarkerText } from "@/components/kokonutui/marker-text";

const stats = [
  { value: 6, label: "Services under one roof" },
  { value: 12, label: "Case studies in our portfolio" },
  { value: 2, label: "Studios: Noida and Los Angeles" },
];

export function Intro() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return;
    }

    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-intro-reveal]", {
          y: 28,
          autoAlpha: 0,
          duration: 0.95,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: section,
            start: "top 72%",
            once: true,
          },
        });

        const counters = section.querySelectorAll<HTMLElement>("[data-count]");

        counters.forEach((counter) => {
          const target = Number(counter.dataset.count ?? "0");
          const state = { value: 0 };

          gsap.to(state, {
            value: target,
            duration: 1.4,
            ease: "power2.out",
            snap: { value: 1 },
            scrollTrigger: {
              trigger: counter,
              start: "top 85%",
              once: true,
            },
            onUpdate: () => {
              counter.textContent = String(Math.round(state.value));
            },
          });
        });
      });
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="scroll-mt-24 bg-page text-fg">
      <div className="shell section-pad">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="eyebrow text-fg/70" data-intro-reveal>
              Who we are
            </p>
            <h2
              className="headline mt-6 text-[clamp(2.55rem,4.7vw,4.65rem)]"
              data-intro-reveal
            >
              One partner from first idea to long-term impact.
            </h2>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div data-intro-reveal>
              <MarkerText className="text-[clamp(1.4rem,2.1vw,1.95rem)] font-medium leading-[1.45] tracking-[-0.02em] text-fg">
                We design, build and look after the{" "}
                <Mark type="underline" color="var(--theme-ember)">
                  digital systems
                </Mark>{" "}
                your business runs on.
              </MarkerText>
            </div>

            <p className="body-copy mt-8" data-intro-reveal>
              Centryx is a full-service IT solutions company. We combine strategy, design and
              engineering to simplify how businesses work and how their customers buy.
            </p>
            <p className="body-copy mt-4" data-intro-reveal>
              From websites and content platforms to e-commerce, mobile apps and search, we
              build products that are quick to launch, easy to run and ready to grow.
            </p>

            <dl
              className="mt-11 grid gap-8 border-t border-fg/15 pt-8 sm:grid-cols-3"
              data-intro-reveal
            >
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span
                      className="block text-5xl font-bold tracking-[-0.04em] text-fg"
                      data-count={stat.value}
                    >
                      {stat.value}
                    </span>
                    <span className="mt-2 block max-w-[13rem] text-sm leading-snug text-fg/65">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>

            <Link
              href="/about"
              className="link-underline mt-10 text-base font-medium text-fg"
              data-intro-reveal
            >
              More about Centryx
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
