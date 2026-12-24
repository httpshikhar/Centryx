import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

export function ScrollManager() {
  const { pathname, hash } = useLocation();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });

      return;
    }

    const id = decodeURIComponent(hash.slice(1));

    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(id);

      if (target) {
        target.scrollIntoView({
          behavior: reducedMotion ? "auto" : "smooth",
          block: "start",
        });
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash, reducedMotion]);

  return null;
}
