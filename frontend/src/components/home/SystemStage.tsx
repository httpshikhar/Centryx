import { Suspense, lazy, useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { ScrollTrigger, gsap } from "@/lib/gsap";
import { useMediaQuery, usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

const SystemScene = lazy(() =>
  import("@/components/home/SystemScene").then((module) => ({ default: module.SystemScene }))
);

interface Beat {
  title: string;
  body: string;
}

const beats: readonly Beat[] = [
  {
    title: "Six disciplines.",
    body: "Strategy, design, web, commerce, mobile and search — often spread across separate vendors.",
  },
  {
    title: "One team, aligned.",
    body: "We plan, design and build together, so nothing gets lost in the handover.",
  },
  {
    title: "A single connected system.",
    body: "Content, storefront, app and search share one foundation: easy to run and ready to scale.",
  },
  {
    title: "Built to keep evolving.",
    body: "After launch we stay on to maintain, measure and extend what we built.",
  },
];

const accentBars = ["bg-cobalt", "bg-paper", "bg-ember", "bg-cobalt", "bg-paper", "bg-ember"];

function beatFromProgress(progress: number): number {
  if (progress < 0.25) {
    return 0;
  }

  if (progress < 0.5) {
    return 1;
  }

  if (progress < 0.75) {
    return 2;
  }

  return 3;
}

function StaticStack() {
  return (
    <div
      className="relative flex h-72 flex-col items-center justify-center gap-2.5 overflow-hidden rounded-2xl border border-white/10 bg-ink-soft"
      aria-hidden="true"
    >
      <div className="absolute inset-0 blueprint opacity-60" />
      <div className="relative mb-2 size-8 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffffff,#9fb8d6_45%,#232c3d_100%)]" />
      {accentBars.map((accent, index) => (
        <div
          key={accent + String(index)}
          className={cn(
            "relative flex h-5 w-[68%] items-center justify-end rounded-md border border-white/10 bg-gradient-to-r from-ink-line via-[#1a2333] to-ink-line pr-3",
            index % 2 === 0 ? "-translate-x-2" : "translate-x-2"
          )}
        >
          <span className={cn("h-1 w-12 rounded-full", accent)} />
        </div>
      ))}
      <div className="relative mt-2 h-0.5 w-[62%] rounded-full bg-cobalt" />
    </div>
  );
}

function ProgressRail({ activeBeat, progressRef }: { activeBeat: number; progressRef: RefObject<number> }) {
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleX(${Math.max(0.02, progressRef.current)})`;
      }

      frame = window.requestAnimationFrame(update);
    };

    frame = window.requestAnimationFrame(update);

    return () => window.cancelAnimationFrame(frame);
  }, [progressRef]);

  return (
    <div className="mt-10 max-w-md" aria-hidden="true">
      <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-white/12">
        <div ref={fillRef} className="absolute inset-0 origin-left scale-x-0 bg-cobalt" />
      </div>
      <div className="mt-4 flex items-center justify-between text-sm text-paper/65">
        <span>{beats[activeBeat]?.title}</span>
        <span className="tabular-nums">0{activeBeat + 1} / 0{beats.length}</span>
      </div>
    </div>
  );
}

export function SystemStage() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [activeBeat, setActiveBeat] = useState(0);
  const [inView, setInView] = useState(false);

  const reducedMotion = usePrefersReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 900px)");
  const interactive = isDesktop && !reducedMotion;

  useLayoutEffect(() => {
    if (!interactive) {
      return;
    }

    const section = sectionRef.current;
    const track = trackRef.current;

    if (!section || !track) {
      return;
    }

    const context = gsap.context(() => {
      const trigger = ScrollTrigger.create({
        trigger: track,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          progressRef.current = self.progress;
          const nextBeat = beatFromProgress(self.progress);

          setActiveBeat((current) => (current === nextBeat ? current : nextBeat));
        },
      });

      return () => trigger.kill();
    }, section);

    return () => {
      context.revert();
      progressRef.current = 0;
      setActiveBeat(0);
    };
  }, [interactive]);

  useEffect(() => {
    if (!interactive) {
      return;
    }

    const node = canvasWrapRef.current;

    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin: "220px 0px" }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [interactive]);

  if (!interactive) {
    return (
      <section id="system" className="scroll-mt-24 border-t border-white/10 bg-ink text-paper">
        <div className="shell section-pad">
          <p className="eyebrow text-paper/65">Inside a Centryx build</p>
          <h2 className="headline mt-6 max-w-[18ch] text-[clamp(2.4rem,6.2vw,4.6rem)]">
            Six disciplines. One system.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-paper/65">
            Most projects need more than one skill. Here is how our work fits together.
          </p>

          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <StaticStack />
            </div>
            <ol className="lg:col-span-7">
              {beats.map((beat, index) => (
                <li
                  key={beat.title}
                  className="grid grid-cols-[auto_1fr] gap-x-5 border-t border-white/10 py-6 last:border-b"
                >
                  <span className="pt-1 text-sm font-medium tabular-nums text-cobalt">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="text-xl font-medium tracking-tight text-paper sm:text-2xl">
                      {beat.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-base leading-relaxed text-paper/65">
                      {beat.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="system"
      aria-label="How Centryx connects six services into one system"
      className="relative scroll-mt-0 bg-ink text-paper"
    >
      <div ref={trackRef} className="relative h-[360svh]">
        <div className="sticky top-0 flex h-svh items-center overflow-hidden">
          <div className="blueprint pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(11,124,255,0.2)_0%,rgba(11,124,255,0.04)_45%,transparent_70%)]"
            aria-hidden="true"
          />

          <div className="shell relative grid w-full grid-cols-12 items-center gap-6 pt-20">
            <div className="relative z-10 col-span-5">
              <p className="eyebrow text-paper/65">Inside a Centryx build</p>
              <h2 className="headline mt-5 text-[clamp(2.4rem,4.2vw,4.35rem)]">
                Six disciplines.
                <br />
                One system.
              </h2>

              <div className="relative mt-9 min-h-[172px]">
                {beats.map((beat, index) => (
                  <div
                    key={beat.title}
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                      index === activeBeat
                        ? "translate-y-0 opacity-100"
                        : "pointer-events-none translate-y-3 opacity-0"
                    )}
                  >
                    <h3 className="text-xl font-medium tracking-tight text-paper sm:text-2xl">
                      {beat.title}
                    </h3>
                    <p className="mt-3 max-w-md text-base leading-relaxed text-paper/65 sm:text-lg">
                      {beat.body}
                    </p>
                  </div>
                ))}
              </div>

              <ProgressRail activeBeat={activeBeat} progressRef={progressRef} />
            </div>

            <div ref={canvasWrapRef} className="relative col-span-7 h-[68svh]">
              <Suspense fallback={<StaticStack />}>
                <SystemScene progressRef={progressRef} active={inView} />
              </Suspense>
            </div>
          </div>

          <p
            className="pointer-events-none absolute bottom-6 right-8 text-sm text-paper/60"
            aria-hidden="true"
          >
            Scroll to assemble
          </p>
        </div>
      </div>

      <ol className="sr-only">
        {beats.map((beat) => (
          <li key={beat.title}>
            {beat.title} {beat.body}
          </li>
        ))}
      </ol>
    </section>
  );
}
