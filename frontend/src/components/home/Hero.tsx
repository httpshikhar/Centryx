import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowDownRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { heroCards } from "@/data/site";
import DynamicText from "@/components/kokonutui/dynamic-text";
import SlideTextButton from "@/components/kokonutui/slide-text-button";

const cardLayout = [
  "left-0 top-[20%] z-20 w-[68%] -rotate-2",
  "right-0 top-0 z-10 w-[47%] rotate-[2.5deg]",
  "bottom-0 right-[3%] z-30 w-[43%] rotate-[3deg]",
];

const cardDepths = [14, -18, 12];

const rotatingWords = ["websites", "platforms", "storefronts", "mobile apps"].map(
  (word) => ({ text: word })
);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return;
    }

    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({ defaults: { ease: "expo.out" } });

        timeline
          .from(
            "[data-hero-card]",
            { y: 48, scale: 0.95, autoAlpha: 0, duration: 1.15, stagger: 0.13 },
            0
          )
          .from("[data-hero-line]", { yPercent: 112, duration: 1.05, stagger: 0.11 }, 0.1)
          .from(
            "[data-hero-fade]",
            { y: 20, autoAlpha: 0, duration: 0.85, stagger: 0.09 },
            0.45
          );

        const quickSetters = heroCards.map((_, index) => {
          const card = section.querySelector(`[data-hero-card="${index}"]`);

          if (!card) {
            return null;
          }

          const depth = cardDepths[index] ?? 0;

          return {
            x: gsap.quickTo(card, "x", { duration: 0.9, ease: "power3.out" }),
            y: gsap.quickTo(card, "y", { duration: 0.9, ease: "power3.out" }),
            depth,
          };
        });

        const finePointer = window.matchMedia("(pointer: fine)").matches;

        if (!finePointer) {
          return;
        }

        const onPointerMove = (event: PointerEvent) => {
          const bounds = section.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width - 0.5;
          const y = (event.clientY - bounds.top) / bounds.height - 0.5;

          for (const setter of quickSetters) {
            if (!setter) {
              continue;
            }

            setter.x(x * setter.depth);
            setter.y(y * setter.depth);
          }
        };

        section.addEventListener("pointermove", onPointerMove);

        return () => section.removeEventListener("pointermove", onPointerMove);
      });
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-ink pb-16 pt-32 text-paper sm:pb-20 sm:pt-36 lg:min-h-[100svh] lg:pb-24 lg:pt-40"
    >
      <div className="blueprint pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-[18%] top-[-12%] h-[70vw] w-[70vw] rounded-full bg-[radial-gradient(circle,rgba(11,124,255,0.26)_0%,rgba(11,124,255,0.06)_42%,transparent_68%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-[-30%] left-[-15%] h-[50vw] w-[50vw] rounded-full bg-[radial-gradient(circle,rgba(255,90,42,0.12)_0%,transparent_62%)]"
        aria-hidden="true"
      />

      <div className="shell relative grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="relative z-10 lg:col-span-6">
          <h1 className="headline mt-6 text-[clamp(2.6rem,11.5vw,4.8rem)] text-paper lg:text-[clamp(2.6rem,6vw,5.75rem)]">
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="block whitespace-nowrap" data-hero-line>
                Digital systems
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="block whitespace-nowrap" data-hero-line>
                built to fit.
              </span>
            </span>
          </h1>

          <p
            className="mt-7 flex flex-wrap items-baseline gap-x-2.5 text-xl font-medium tracking-tight text-paper sm:text-2xl"
            data-hero-fade
          >
            <span className="text-paper/70">We build</span>
            <DynamicText
              words={rotatingWords}
              mode="morph"
              interval={2300}
              className="font-bold text-cobalt"
            />
          </p>

          <p
            className="mt-5 max-w-[34rem] text-lg leading-relaxed text-paper/70 sm:text-xl"
            data-hero-fade
          >
            Centryx is a full-service IT studio in Noida and Los Angeles. We turn ideas into
            fast, secure digital products — and look after them long after launch.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4" data-hero-fade>
            <SlideTextButton
              text="Start a project"
              hoverText="Let's talk"
              href="/#contact"
              className="h-12 bg-cobalt-deep px-7 text-base text-white hover:bg-[#0043a3] md:min-w-0"
            />
            <Link
              to="/#work"
              className="link-underline text-base font-medium text-paper/85 hover:text-paper"
            >
              See selected work
              <ArrowDownRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="relative lg:col-span-6">
          <div
            className="relative mx-auto h-[330px] w-full max-w-[640px] sm:h-[440px] lg:h-[560px]"
            role="group"
            aria-label="Selected Centryx client work"
          >
            {heroCards.map((card, index) => (
              <figure
                key={card.client}
                data-hero-card={index}
                className={`absolute overflow-hidden rounded-2xl border border-white/15 bg-ink-soft shadow-[0_24px_70px_rgba(0,0,0,0.5)] ${cardLayout[index]}`}
              >
                <img
                  src={card.image}
                  alt={card.alt}
                  width={800}
                  height={568}
                  loading="eager"
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-ink/95 px-3 py-2 backdrop-blur-md">
                  <span className="text-sm font-medium text-paper">{card.client}</span>
                  <span className="hidden text-xs text-paper/75 sm:block">{card.service}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
