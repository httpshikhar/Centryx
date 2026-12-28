import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import SlideTextButton from "@/components/kokonutui/slide-text-button";

interface CtaBandProps {
  eyebrow?: string;
  title?: string;
  description?: string;
}

export function CtaBand({
  eyebrow = "Start a project",
  title = "Got a project in mind? Let's build it together.",
  description = "From a new website to a platform that runs your operations, tell us what you are trying to achieve. We will tell you honestly what it takes.",
}: CtaBandProps) {
  return (
    <section className="relative overflow-hidden border-t border-fg/10 bg-page text-fg">
      <div className="blueprint pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="glow-cobalt pointer-events-none absolute -right-24 top-0 h-[34rem] w-[34rem] rounded-full"
        aria-hidden="true"
      />
      <div
        className="glow-ember pointer-events-none absolute -bottom-40 left-1/4 h-[28rem] w-[28rem] rounded-full"
        aria-hidden="true"
      />

      <div className="shell section-pad relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-fg/70">{eyebrow}</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="headline mt-6 max-w-[15ch] text-[clamp(2.5rem,5.4vw,5.2rem)]">
                {title}
              </h2>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-5" delay={0.1}>
            <p className="text-lg leading-relaxed text-fg/65">{description}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
              <SlideTextButton
                text="Start a project"
                hoverText="Let's talk"
                href="/contact"
                className="h-12 bg-cobalt-deep px-7 text-base text-white hover:bg-[#003a85] md:min-w-0"
              />
              <Link
                href="/work"
                className="link-underline text-base font-medium text-fg/85 hover:text-fg"
              >
                See our work
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
