import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { featuredWork } from "@/data/site";
import { cn } from "@/lib/utils";

const tileSpan = [
  "lg:col-span-7",
  "lg:col-span-5 lg:mt-16",
  "lg:col-span-5",
  "lg:col-span-7 lg:mt-10",
  "lg:col-span-6",
  "lg:col-span-6 lg:mt-12",
];

const imageRatio = [
  "aspect-[16/10]",
  "aspect-[4/3]",
  "aspect-[4/3]",
  "aspect-[16/10]",
  "aspect-[5/4]",
  "aspect-[5/4]",
];

export function Work() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return;
    }

    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-work-head]", {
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

        gsap.utils.toArray<HTMLElement>("[data-work-card]").forEach((card) => {
          gsap.from(card, {
            y: 44,
            autoAlpha: 0,
            duration: 1,
            ease: "expo.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              once: true,
            },
          });

          const image = card.querySelector<HTMLElement>("[data-work-image]");

          if (image) {
            gsap.fromTo(
              image,
              { yPercent: -7, scale: 1.12 },
              {
                yPercent: 7,
                scale: 1.12,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          }
        });
      });
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="scroll-mt-24 border-t border-white/10 bg-ink text-paper"
    >
      <div className="shell section-pad">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow text-paper/65" data-work-head>
              Selected work
            </p>
            <h2
              className="headline mt-6 text-[clamp(2.55rem,5.2vw,5.15rem)]"
              data-work-head
            >
              Built for real businesses.
              <br />
              Living in the real world.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9" data-work-head>
            <p className="text-lg leading-relaxed text-paper/65">
              A sample of the twelve case studies in our portfolio — colleges, lodges,
              manufacturers, retailers and fintech teams.
            </p>
            <Link
              to="/work"
              className="link-underline mt-6 text-base font-medium text-paper"
            >
              See all case studies
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-14 sm:mt-20 lg:grid-cols-12 lg:gap-y-4">
          {featuredWork.map((study, index) => (
            <article
              key={study.slug}
              className={cn("min-w-0", tileSpan[index])}
              data-work-card
            >
              <Link to={study.path} className="group block">
                <div
                  className={cn(
                    "relative overflow-hidden rounded-2xl border border-white/10 bg-ink-soft",
                    imageRatio[index]
                  )}
                >
                  <img
                    src={study.image}
                    alt={study.alt}
                    width={900}
                    height={640}
                    loading="lazy"
                    className="absolute inset-0 size-full object-cover will-change-transform transition-[filter] duration-500 group-hover:brightness-110"
                    data-work-image
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-ink/70 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.12em] text-paper/85 backdrop-blur-md">
                    {study.sector}
                  </span>
                  <span
                    className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full border border-white/15 bg-ink/65 text-paper backdrop-blur-md transition-colors duration-300 group-hover:bg-cobalt group-hover:text-white"
                    aria-hidden="true"
                  >
                    <ArrowUpRight size={18} />
                  </span>
                </div>
                <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-white/10 pb-5">
                  <h3 className="text-2xl font-medium tracking-tight text-paper sm:text-[1.75rem]">
                    {study.client}
                  </h3>
                  <p className="text-sm text-paper/55">{study.services}</p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
