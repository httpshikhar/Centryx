"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useMediaQuery, usePrefersReducedMotion } from "@/hooks/useMediaQuery";

const INTERACTIVE_SELECTOR = "a, button, summary, [role='button'], input, select, textarea, label";

const ringBase = { borderColor: "rgba(255,255,255,0.75)", backgroundColor: "rgba(255,255,255,0)" };
const ringActive = { borderColor: "rgba(255,255,255,0.95)", backgroundColor: "rgba(255,255,255,0.18)" };

export function CustomCursor() {
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reducedMotion = usePrefersReducedMotion();
  const enabled = finePointer && !reducedMotion;
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const dot = dotRef.current;
    const ring = ringRef.current;

    if (!dot || !ring) {
      return;
    }

    const root = document.documentElement;
    root.classList.add("has-custom-cursor");
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, autoAlpha: 0, ...ringBase });

    const dotX = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power3.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power3.out" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.42, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.42, ease: "power3.out" });

    let shown = false;
    let hovering = false;

    const show = () => {
      if (shown) {
        return;
      }

      shown = true;
      gsap.to([dot, ring], { autoAlpha: 1, duration: 0.2, overwrite: "auto" });
    };

    const hide = () => {
      shown = false;
      gsap.to([dot, ring], { autoAlpha: 0, duration: 0.2, overwrite: "auto" });
    };

    const onMove = (event: PointerEvent) => {
      dotX(event.clientX);
      dotY(event.clientY);
      ringX(event.clientX);
      ringY(event.clientY);
      show();
    };

    const onOver = (event: PointerEvent) => {
      const target = event.target;
      hovering = target instanceof Element && target.closest(INTERACTIVE_SELECTOR) !== null;

      gsap.to(ring, {
        scale: hovering ? 1.85 : 1,
        ...(hovering ? ringActive : ringBase),
        duration: 0.28,
        ease: "power3.out",
        overwrite: "auto",
      });
      gsap.to(dot, { scale: hovering ? 0.55 : 1, duration: 0.28, ease: "power3.out", overwrite: "auto" });
    };

    const onDown = () => {
      gsap.to(ring, { scale: 0.82, duration: 0.16, ease: "power2.out", overwrite: "auto" });
    };

    const onUp = () => {
      gsap.to(ring, {
        scale: hovering ? 1.85 : 1,
        duration: 0.22,
        ease: "power3.out",
        overwrite: "auto",
      });
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerup", onUp, { passive: true });
    root.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);

    return () => {
      root.classList.remove("has-custom-cursor");
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      gsap.killTweensOf([dot, ring]);
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[120] size-9 rounded-full border border-white/75 opacity-0 mix-blend-difference will-change-transform"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[120] size-1.5 rounded-full bg-white opacity-0 mix-blend-difference will-change-transform"
      />
    </>
  );
}
