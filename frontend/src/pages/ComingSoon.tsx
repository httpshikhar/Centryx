import { Link, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export function ComingSoon() {
  const { pathname } = useLocation();

  return (
    <section className="relative flex min-h-svh items-center overflow-hidden bg-ink text-paper">
      <div className="blueprint pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute right-[-10%] top-[-15%] h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(11,124,255,0.22)_0%,transparent_65%)]"
        aria-hidden="true"
      />
      <div className="shell relative py-36">
        <p className="eyebrow text-paper/65">Page rebuild in progress</p>
        <h1 className="headline mt-6 max-w-[16ch] text-[clamp(2.8rem,7vw,6rem)]">
          This page is next on the list.
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-paper/65">
          We are rebuilding Centryx one page at a time. The path{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5 text-base text-paper/85">
            {pathname}
          </code>{" "}
          is not live yet — start from the homepage to see the new direction.
        </p>
        <Link
          to="/"
          className="mt-10 inline-flex h-12 items-center gap-2 rounded-lg bg-cobalt-deep px-6 text-base font-medium text-white transition-colors hover:bg-[#0043a3]"
        >
          <ArrowLeft size={18} aria-hidden="true" />
          Back to homepage
        </Link>
      </div>
    </section>
  );
}
