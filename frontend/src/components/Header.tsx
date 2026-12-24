import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import SlideTextButton from "@/components/kokonutui/slide-text-button";
import { primaryNav } from "@/data/site";
import type { Theme } from "@/hooks/useTheme";

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);
  const nextThemeLabel = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";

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
      <div className="shell relative z-50">
        <div className="flex items-center justify-between gap-3 rounded-full border border-fg/10 bg-page/85 py-2.5 pl-4 pr-2.5 backdrop-blur-xl sm:gap-4 sm:pl-6">
          <Link to="/" aria-label="Centryx home" className="shrink-0" onClick={closeMenu}>
            <Logo className="h-7 w-auto sm:h-8" />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {primaryNav.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={closeMenu}
                className="text-sm font-medium text-fg/75 transition-colors duration-200 hover:text-fg"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={nextThemeLabel}
              title={nextThemeLabel}
              className="flex size-10 items-center justify-center rounded-full border border-fg/15 text-fg transition-colors duration-200 hover:border-fg/40 hover:bg-fg/5"
            >
              {theme === "dark" ? (
                <Sun size={18} aria-hidden="true" />
              ) : (
                <Moon size={18} aria-hidden="true" />
              )}
            </button>

            <div className="hidden sm:block">
              <SlideTextButton
                text="Start a project"
                hoverText="Let's talk"
                href="/#contact"
                className="h-10 px-5 text-sm md:min-w-0"
                onClick={closeMenu}
              />
            </div>

            <button
              type="button"
              className="flex size-10 items-center justify-center rounded-full border border-fg/15 text-fg transition-colors duration-200 hover:border-fg/40 hover:bg-fg/5 lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="fixed inset-0 top-0 z-40 flex flex-col bg-page px-6 pb-8 pt-28 lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {primaryNav.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="border-b border-fg/10 py-5 text-3xl font-bold tracking-tight text-fg"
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
              className="h-12 w-full px-6 text-base md:min-w-0"
              onClick={closeMenu}
            />
          </div>
        </div>
      ) : null}
    </header>
  );
}
