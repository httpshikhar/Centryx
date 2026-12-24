import { useLayoutEffect, useRef } from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { contact, services } from "@/data/site";

const fieldClass =
  "mt-2 w-full rounded-lg border border-white/12 bg-ink/70 px-4 py-3 text-base text-paper placeholder:text-paper/50 disabled:cursor-not-allowed disabled:opacity-80";

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return;
    }

    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-contact-reveal]", {
          y: 30,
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
      });
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative scroll-mt-24 overflow-hidden border-t border-white/10 bg-ink text-paper"
    >
      <div className="blueprint pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-32 top-0 h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(11,124,255,0.24)_0%,transparent_65%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-48 left-1/3 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(255,90,42,0.14)_0%,transparent_65%)]"
        aria-hidden="true"
      />

      <div className="shell section-pad relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="eyebrow text-paper/65" data-contact-reveal>
              Start a conversation
            </p>
            <h2
              className="headline mt-6 text-[clamp(2.7rem,5.2vw,5.1rem)]"
              data-contact-reveal
            >
              Tell us what you&apos;re building.
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-paper/65" data-contact-reveal>
              Whether you need a new website, a store that sells better or a hand keeping
              things running, start with a short conversation. We will tell you honestly
              what it takes.
            </p>

            <ul className="mt-10 space-y-5" data-contact-reveal>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="group flex items-start gap-4 text-paper transition-colors hover:text-white"
                >
                  <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full border border-white/12 text-cobalt transition-colors group-hover:border-cobalt group-hover:bg-cobalt group-hover:text-white">
                    <Mail size={17} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm text-paper/60">Email</span>
                    <span className="mt-0.5 block text-lg font-medium">{contact.email}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={contact.phoneHref}
                  className="group flex items-start gap-4 text-paper transition-colors hover:text-white"
                >
                  <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full border border-white/12 text-cobalt transition-colors group-hover:border-cobalt group-hover:bg-cobalt group-hover:text-white">
                    <Phone size={17} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm text-paper/60">Phone</span>
                    <span className="mt-0.5 block text-lg font-medium">{contact.phoneDisplay}</span>
                  </span>
                </a>
              </li>
              {contact.offices.map((office) => (
                <li key={office.label} className="flex items-start gap-4">
                  <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full border border-white/12 text-cobalt">
                    <MapPin size={17} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm text-paper/60">{office.label}</span>
                    <span className="mt-0.5 block text-lg font-medium leading-snug">
                      {office.lines.join(", ")}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 lg:col-start-7" data-contact-reveal>
            <div className="rounded-3xl border border-white/10 bg-ink-soft/85 p-6 backdrop-blur-sm sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-2xl font-medium tracking-tight text-paper">
                  Project enquiry
                </h3>
                <span className="rounded-full border border-ember/40 bg-ember/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.12em] text-[#ffb093]">
                  Form paused
                </span>
              </div>
              <p
                id="form-paused-note"
                className="mt-4 rounded-xl border border-white/10 bg-ink/60 px-4 py-3.5 text-sm leading-relaxed text-paper/70"
              >
                The enquiry form is switched off while the new backend is being built. Email
                or call us in the meantime and we will get back to you.
              </p>

              <form className="mt-7" aria-describedby="form-paused-note">
                <fieldset disabled className="grid gap-5 border-0 p-0 sm:grid-cols-2">
                  <legend className="sr-only">Project enquiry (currently disabled)</legend>

                  <label className="block text-sm font-medium text-paper/75">
                    Name
                    <input
                      type="text"
                      name="name"
                      autoComplete="name"
                      placeholder="Your name"
                      className={fieldClass}
                    />
                  </label>

                  <label className="block text-sm font-medium text-paper/75">
                    Email
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      className={fieldClass}
                    />
                  </label>

                  <label className="block text-sm font-medium text-paper/75">
                    Company
                    <span className="font-normal text-paper/60"> (optional)</span>
                    <input
                      type="text"
                      name="company"
                      autoComplete="organization"
                      placeholder="Company name"
                      className={fieldClass}
                    />
                  </label>

                  <label className="block text-sm font-medium text-paper/75">
                    What do you need?
                    <select name="service" defaultValue="" className={fieldClass}>
                      <option value="" disabled>
                        Choose a service
                      </option>
                      {services.map((service) => (
                        <option key={service.slug} value={service.name}>
                          {service.name}
                        </option>
                      ))}
                      <option value="not-sure">Not sure yet</option>
                    </select>
                  </label>

                  <label className="block text-sm font-medium text-paper/75 sm:col-span-2">
                    Project details
                    <textarea
                      name="message"
                      rows={5}
                      placeholder="What are you trying to build or improve?"
                      className={`${fieldClass} resize-y`}
                    />
                  </label>

                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      disabled
                      className="inline-flex h-12 w-full cursor-not-allowed items-center justify-center gap-2 rounded-lg bg-paper px-7 text-base font-medium text-ink opacity-65 sm:w-auto"
                    >
                      Send enquiry
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </button>
                  </div>
                </fieldset>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
