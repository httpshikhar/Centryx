"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/data/site";
import { cn } from "@/lib/utils";

const sectors: string[] = [];

for (const study of caseStudies) {
  if (!sectors.includes(study.sector)) {
    sectors.push(study.sector);
  }
}

const filters = ["All", ...sectors];

export function WorkGrid() {
  const [active, setActive] = useState("All");

  const visibleStudies =
    active === "All"
      ? caseStudies
      : caseStudies.filter((study) => study.sector === active);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter case studies by sector">
        {filters.map((filter) => {
          const isActive = filter === active;

          return (
            <button
              key={filter}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(filter)}
              className={cn(
                "min-h-10 cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200",
                isActive
                  ? "border-fg bg-fg text-page"
                  : "border-fg/15 text-fg/70 hover:border-fg/40 hover:text-fg"
              )}
            >
              {filter}
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-sm text-fg/60" role="status">
        Showing {visibleStudies.length} of {caseStudies.length} case studies
      </p>

      <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {visibleStudies.map((study) => (
          <article key={`${active}-${study.slug}`} className="grid-enter min-w-0">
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
                <span
                  className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full border border-white/20 bg-[#08090d]/65 text-white backdrop-blur-md transition-colors duration-300 group-hover:bg-cobalt group-hover:text-white"
                  aria-hidden="true"
                >
                  <ArrowUpRight size={18} />
                </span>
              </div>

              <div className="mt-5 border-b border-fg/10 pb-5">
                <h2 className="text-2xl font-medium tracking-tight text-fg sm:text-[1.6rem]">
                  {study.client}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-fg/60">{study.services}</p>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
