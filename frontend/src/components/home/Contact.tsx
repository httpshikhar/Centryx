"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { ContactChannels } from "@/components/ContactChannels";
import { ContactForm } from "@/components/ContactForm";

interface ContactSectionProps {
  id?: string;
  eyebrow?: string;
  heading?: string;
  intro?: string;
}

export function Contact({
  id = "contact",
  eyebrow = "Start a conversation",
  heading = "Tell us what you're building.",
  intro = "Whether you need a new website, a store that sells better or a hand keeping things running, start with a short conversation. We will tell you honestly what it takes.",
}: ContactSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return;
    }

    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-contact-reveal]", {
          y: 30,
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
      });
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      className="relative scroll-mt-24 overflow-hidden border-t border-fg/10 bg-panel text-fg"
    >
      <div className="blueprint pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="glow-cobalt pointer-events-none absolute -right-32 top-0 h-[38rem] w-[38rem] rounded-full"
        aria-hidden="true"
      />
      <div
        className="glow-ember pointer-events-none absolute -bottom-48 left-1/3 h-[30rem] w-[30rem] rounded-full"
        aria-hidden="true"
      />

      <div className="shell section-pad relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="eyebrow text-fg/70" data-contact-reveal>
              {eyebrow}
            </p>
            <h2 className="headline mt-6 text-[clamp(2.7rem,5.2vw,5.1rem)]" data-contact-reveal>
              {heading}
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-fg/65" data-contact-reveal>
              {intro}
            </p>

            <div data-contact-reveal>
              <ContactChannels className="mt-10" />
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7" data-contact-reveal>
            <div className="rounded-3xl border border-fg/10 bg-raised/85 p-6 backdrop-blur-sm sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-2xl font-medium tracking-tight text-fg">Project enquiry</h3>
                <span className="rounded-full border border-fg/15 px-3 py-1 text-xs font-medium uppercase tracking-[0.12em] text-fg/65">
                  Replies by email or phone
                </span>
              </div>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-fg/65">
                Share the essentials below and we will follow up to talk through scope, timing
                and next steps.
              </p>

              <div className="mt-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
