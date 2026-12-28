"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { clients } from "@/data/site";

export function ClientMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const track = trackRef.current;

    if (!track || reducedMotion) {
      return;
    }

    const context = gsap.context(() => {
      gsap.to(track, {
        xPercent: -50,
        duration: 36,
        ease: "none",
        repeat: -1,
      });
    }, track);

    return () => context.revert();
  }, [reducedMotion]);

  return (
    <section aria-label="Clients we work with" className="border-y border-fg/10 bg-page py-7">
      <div className="shell flex flex-col gap-2 pb-6 sm:flex-row sm:items-baseline sm:justify-between">
        <p className="text-base font-medium text-fg/75">
          Trusted by teams in education, hospitality, fintech and industry
        </p>
        <p className="text-sm text-fg/65">Twelve clients in the portfolio</p>
      </div>

      {reducedMotion ? (
        <ul className="shell flex flex-wrap gap-x-7 gap-y-2 text-base font-medium text-fg/65">
          {clients.map((client) => (
            <li key={client}>{client}</li>
          ))}
        </ul>
      ) : (
        <div
          className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]"
          aria-hidden="true"
        >
          <div ref={trackRef} className="flex w-max will-change-transform">
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex shrink-0 items-center">
                {clients.map((client) => (
                  <li
                    key={`${copy}-${client}`}
                    className="flex items-center gap-10 pr-10 text-lg font-medium tracking-tight text-fg/65"
                  >
                    <span>{client}</span>
                    <span className="size-1.5 rounded-full bg-cobalt" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
