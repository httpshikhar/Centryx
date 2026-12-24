import { useLayoutEffect, useRef } from "react";
import { Plus } from "lucide-react";
import { gsap } from "@/lib/gsap";

const faqs = [
  {
    question: "What kinds of projects do you take on?",
    answer:
      "Websites, CMS-based content platforms, e-commerce stores, iOS and Android apps, SEO and ongoing website maintenance. Most projects combine two or three of these.",
  },
  {
    question: "Can you work on an existing website or app?",
    answer:
      "Yes. SEO and maintenance engagements usually start with a review of what you already have. From there we fix or extend it, and only recommend a rebuild when it is the sensible option.",
  },
  {
    question: "How is a project scoped and priced?",
    answer:
      "Every project is scoped individually after a discovery conversation. You get the deliverables, plan and cost in writing before production work starts, so there are no surprises later.",
  },
  {
    question: "Do you offer ongoing support after launch?",
    answer:
      "Yes. Our website maintenance plans cover updates, security monitoring, backups, performance checks and content changes on a regular schedule, with a clear report each month.",
  },
  {
    question: "How do we get started?",
    answer:
      "Tell us what you are trying to achieve by email or phone. We will talk through your goals and constraints, then outline a scope and next step.",
  },
];

export function Faq() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return;
    }

    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-faq-head]", {
          y: 26,
          autoAlpha: 0,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: section,
            start: "top 72%",
            once: true,
          },
        });

        gsap.from("[data-faq-item]", {
          y: 22,
          autoAlpha: 0,
          duration: 0.8,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: "[data-faq-list]",
            start: "top 80%",
            once: true,
          },
        });
      });
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section ref={sectionRef} id="faq" className="scroll-mt-24 bg-paper-soft text-ink">
      <div className="shell section-pad">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-ink/70" data-faq-head>
                Questions
              </p>
              <h2
                className="headline mt-6 text-[clamp(2.45rem,4.4vw,4.2rem)]"
                data-faq-head
              >
                Before you ask.
              </h2>
              <p className="body-copy mt-6 max-w-sm" data-faq-head>
                The things clients usually want to know before the first call.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="border-t border-ink/15" data-faq-list>
              {faqs.map((faq, index) => (
                <details
                  key={faq.question}
                  className="group border-b border-ink/15"
                  open={index === 0}
                  data-faq-item
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left [&::-webkit-details-marker]:hidden">
                    <h3 className="text-[clamp(1.2rem,2vw,1.5rem)] font-medium leading-snug tracking-[-0.02em] text-ink">
                      {faq.question}
                    </h3>
                    <span
                      className="flex size-9 shrink-0 items-center justify-center rounded-full border border-ink/20 text-ink transition-[background-color,color,transform,border-color] duration-300 group-open:rotate-45 group-open:border-ink group-open:bg-ink group-open:text-paper"
                      aria-hidden="true"
                    >
                      <Plus size={17} />
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-7 pr-10 text-base leading-relaxed text-ink/65 sm:text-lg">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
