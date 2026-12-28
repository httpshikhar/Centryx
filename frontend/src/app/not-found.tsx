import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-svh items-center overflow-hidden bg-page text-fg">
      <div className="blueprint pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="glow-cobalt pointer-events-none absolute right-[-10%] top-[-15%] h-[36rem] w-[36rem] rounded-full"
        aria-hidden="true"
      />
      <div
        className="glow-ember pointer-events-none absolute bottom-[-30%] left-[-12%] h-[32rem] w-[32rem] rounded-full"
        aria-hidden="true"
      />

      <div className="shell relative py-36">
        <p className="eyebrow text-fg/70">404 — Page not found</p>
        <h1 className="headline mt-6 max-w-[16ch] text-[clamp(2.8rem,7vw,6rem)]">
          This page took a wrong turn.
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-fg/65">
          The address may have changed or the page may no longer exist. Start from the
          homepage or browse our services and case studies.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <Link
            href="/"
            className="inline-flex h-12 items-center gap-2 rounded-lg bg-cobalt-deep px-6 text-base font-medium text-white transition-colors hover:bg-[#003a85]"
          >
            <ArrowLeft size={18} aria-hidden="true" />
            Back to homepage
          </Link>
          <Link href="/services" className="link-underline text-base font-medium text-fg/85 hover:text-fg">
            Explore services
          </Link>
          <Link href="/work" className="link-underline text-base font-medium text-fg/85 hover:text-fg">
            See our work
          </Link>
        </div>
      </div>
    </section>
  );
}
