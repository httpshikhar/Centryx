import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { processSteps } from "@/data/site";

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return;
    }

    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-process-head]", {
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

        gsap.from("[data-process-step]", {
          y: 34,
          autoAlpha: 0,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: "[data-process-list]",
            start: "top 78%",
            once: true,
          },
        });

        if (lineRef.current) {
          gsap.fromTo(
            lineRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: "[data-process-list]",
                start: "top 70%",
                end: "bottom 72%",
                scrub: true,
              },
            }
          );
        }
      });
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="scroll-mt-24 bg-paper text-ink"
    >
      <div className="shell section-pad">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-ink/70" data-process-head>
                How we work
              </p>
              <h2
                className="headline mt-6 text-[clamp(2.55rem,4.8vw,4.7rem)]"
                data-process-head
              >
                A clear path from idea to launch.
              </h2>
              <p className="body-copy mt-6 max-w-md" data-process-head>
                No black boxes. We work in short cycles so you always know what is being
                built, why it matters and what comes next.
              </p>
              <p className="mt-9 max-w-sm border-l-2 border-ember pl-5 text-base leading-relaxed text-ink/65" data-process-head>
                Each step leaves you with something concrete: a plan, a prototype, working
                software or a launch you can stand behind.
              </p>
            </div>
          </div>

          <div className="relative lg:col-span-6 lg:col-start-7">
            <div
              className="absolute left-[1.15rem] top-2 hidden h-[calc(100%-1rem)] w-px bg-ink/10 sm:block"
              aria-hidden="true"
            >
              <div
                ref={lineRef}
                className="h-full w-px origin-top bg-ember"
              />
            </div>

            <ol className="relative space-y-4 sm:space-y-6" data-process-list>
              {processSteps.map((step) => (
                <li key={step.title} data-process-step>
                  <article className="group relative rounded-2xl border border-ink/10 bg-paper-soft p-6 transition-colors duration-300 hover:border-ink/25 sm:grid sm:grid-cols-[auto_1fr] sm:gap-x-6 sm:p-8">
                    <div className="flex items-center gap-4 sm:block">
                      <span
                        className="relative z-10 flex size-10 items-center justify-center rounded-full border border-ink/15 bg-paper sm:mx-auto"
                        aria-hidden="true"
                      >
                        <span className="size-2 rounded-full bg-ember" />
                      </span>
                      <span className="text-sm font-medium uppercase tracking-[0.14em] text-ink/60 sm:hidden">
                        {step.label}
                      </span>
                    </div>
                    <div>
                      <p className="hidden text-sm font-medium uppercase tracking-[0.14em] text-ink/60 sm:block">
                        {step.label}
                      </p>
                      <h3 className="mt-1 text-[clamp(1.7rem,2.6vw,2.25rem)] font-medium leading-tight tracking-[-0.03em] text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-ink/65">
                        {step.body}
                      </p>
                      <p className="mt-5 flex items-start gap-2.5 border-t border-ink/10 pt-4 text-sm leading-snug text-ink/75">
                        <span className="mt-[0.42rem] size-1.5 shrink-0 rounded-full bg-cobalt" aria-hidden="true" />
                        <span>
                          <span className="font-medium text-ink">You get: </span>
                          {step.deliverable}
                        </span>
                      </p>
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
