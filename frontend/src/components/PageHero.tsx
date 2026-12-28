import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "@/components/Reveal";

interface HeroMeta {
  label: string;
  value: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  back?: {
    href: string;
    label: string;
  };
  meta?: readonly HeroMeta[];
}

export function PageHero({ eyebrow, title, description, back, meta }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-fg/10 bg-page text-fg">
      <div className="blueprint pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="glow-cobalt pointer-events-none absolute -right-[16%] top-[-24%] h-[56rem] w-[56rem] rounded-full"
        aria-hidden="true"
      />
      <div
        className="glow-ember pointer-events-none absolute bottom-[-45%] left-[-18%] h-[42rem] w-[42rem] rounded-full"
        aria-hidden="true"
      />

      <div className="shell relative pb-16 pt-32 sm:pb-20 sm:pt-40 lg:pb-24 lg:pt-44">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-8">
            {back ? (
              <Reveal>
                <Link
                  href={back.href}
                  className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-fg/65 transition-colors hover:text-fg"
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                  {back.label}
                </Link>
              </Reveal>
            ) : null}

            <Reveal delay={0.04}>
              <p className="eyebrow text-fg/70">{eyebrow}</p>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="headline mt-6 max-w-[17ch] text-[clamp(2.6rem,7vw,5.6rem)]">
                {title}
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-fg/65 sm:text-xl">
                {description}
              </p>
            </Reveal>
          </div>

          {meta && meta.length > 0 ? (
            <Reveal className="lg:col-span-4" delay={0.16}>
              <dl className="grid gap-px overflow-hidden rounded-2xl border border-fg/10 bg-fg/10 sm:grid-cols-2 lg:grid-cols-1">
                {meta.map((item) => (
                  <div key={item.label} className="bg-raised/85 px-5 py-4 backdrop-blur-sm">
                    <dt className="text-xs font-medium uppercase tracking-[0.14em] text-fg/55">
                      {item.label}
                    </dt>
                    <dd className="mt-1.5 text-base font-medium leading-snug text-fg">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}
