"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

export function RouteScroll() {
  const pathname = usePathname();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash;

      if (!hash) {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });

        return;
      }

      const id = decodeURIComponent(hash.slice(1));

      return window.requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({
          behavior: reducedMotion ? "auto" : "smooth",
          block: "start",
        });
      });
    };

    let frame = scrollToHash();

    const onHashChange = () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }

      frame = scrollToHash();
    };

    window.addEventListener("hashchange", onHashChange);

    return () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }

      window.removeEventListener("hashchange", onHashChange);
    };
  }, [pathname, reducedMotion]);

  return null;
}
