import { useLayoutEffect, useRef } from "react";
import { Compass, Handshake, MessagesSquare, ShieldCheck } from "lucide-react";
import { gsap } from "@/lib/gsap";

const principles = [
  {
    icon: Handshake,
    title: "One team, start to finish",
    body: "The people who scope your project stay on it through design, build and launch. Less handover, fewer lost details.",
  },
  {
    icon: MessagesSquare,
    title: "Plain updates, every week",
    body: "You see progress in working software rather than status decks, and you can give feedback while changes are still cheap.",
  },
  {
    icon: Compass,
    title: "Decisions tied to goals",
    body: "Every feature and page has a reason. We agree how success will be measured before we start, then check against it.",
  },
  {
    icon: ShieldCheck,
    title: "Built to be looked after",
    body: "Clear code, documentation and backups mean your site is easy to maintain — by us or by your own team.",
  },
];

export function Principles() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return;
    }

    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-principles-head]", {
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

        gsap.from("[data-principle]", {
          y: 36,
          autoAlpha: 0,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: "[data-principles-grid]",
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
      id="principles"
      className="relative overflow-hidden border-y border-white/10 bg-ink text-paper"
    >
      <div
        className="pointer-events-none absolute -left-40 top-1/3 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(11,124,255,0.18)_0%,transparent_65%)]"
        aria-hidden="true"
      />
      <div className="shell section-pad relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow text-paper/65" data-principles-head>
              Working with us
            </p>
            <h2
              className="headline mt-6 text-[clamp(2.55rem,5vw,5rem)]"
              data-principles-head
            >
              Good work comes from a good working relationship.
            </h2>
          </div>
          <p
            className="max-w-sm text-lg leading-relaxed text-paper/65 lg:col-span-4 lg:col-start-9"
            data-principles-head
          >
            We keep the process simple and the expectations clear, so your team can stay
            focused on the business.
          </p>
        </div>

        <div
          className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 sm:mt-20"
          data-principles-grid
        >
          {principles.map((principle) => {
            const Icon = principle.icon;

            return (
              <article
                key={principle.title}
                className="group relative bg-ink p-7 transition-colors duration-300 hover:bg-ink-soft sm:p-9"
                data-principle
              >
                <span className="flex size-11 items-center justify-center rounded-full border border-white/12 text-cobalt transition-colors duration-300 group-hover:border-cobalt group-hover:bg-cobalt group-hover:text-white">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-[clamp(1.45rem,2.2vw,1.9rem)] font-medium leading-tight tracking-[-0.025em] text-paper">
                  {principle.title}
                </h3>
                <p className="mt-3 max-w-md text-base leading-relaxed text-paper/60">
                  {principle.body}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
