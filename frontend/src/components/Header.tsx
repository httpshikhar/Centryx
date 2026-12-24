import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import SlideTextButton from "@/components/kokonutui/slide-text-button";
import { primaryNav } from "@/data/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-3 sm:pt-5">
      <div className="shell">
        <div className="flex items-center justify-between gap-4 rounded-full border border-white/10 bg-ink/85 py-2.5 pl-4 pr-2.5 backdrop-blur-xl sm:pl-6">
          <Link to="/" aria-label="Centryx home" className="shrink-0" onClick={closeMenu}>
            <Logo className="h-7 w-auto sm:h-8" />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {primaryNav.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={closeMenu}
                className="text-sm font-medium text-paper/75 transition-colors duration-200 hover:text-paper"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 sm:flex">
            <SlideTextButton
              text="Start a project"
              hoverText="Let's talk"
              href="/#contact"
              className="h-10 bg-paper px-5 text-sm text-ink hover:bg-white md:min-w-0"
              onClick={closeMenu}
            />
          </div>

          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-full border border-white/10 text-paper lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="fixed inset-0 top-0 z-40 flex flex-col bg-ink px-6 pb-8 pt-28 lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {primaryNav.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="border-b border-white/10 py-5 text-3xl font-bold tracking-tight text-paper"
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto pt-8">
            <SlideTextButton
              text="Start a project"
              hoverText="Let's talk"
              href="/#contact"
              className="h-12 w-full bg-paper px-6 text-base text-ink hover:bg-white md:min-w-0"
              onClick={closeMenu}
            />
          </div>
        </div>
      ) : null}
    </header>
  );
}
