import { Link } from "react-router-dom";
import { Logo } from "@/components/Logo";
import { contact, primaryNav, services } from "@/data/site";

const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink text-paper">
      <div className="shell py-14 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" aria-label="Centryx home" className="inline-block">
              <Logo className="h-9 w-auto" />
            </Link>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-paper/60">
              A full-service IT studio in Noida and Los Angeles. We design, build and look after
              the digital systems businesses grow on.
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="text-sm font-medium text-paper/60">Explore</h2>
            <ul className="mt-5 space-y-3">
              <li>
                <Link to="/" className="text-base text-paper/80 transition-colors hover:text-paper">
                  Home
                </Link>
              </li>
              {primaryNav.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-base text-paper/80 transition-colors hover:text-paper"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-medium text-paper/60">Services</h2>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={service.path}
                    className="text-base text-paper/80 transition-colors hover:text-paper"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-medium text-paper/60">Get in touch</h2>
            <ul className="mt-5 space-y-4 text-base">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="link-underline text-paper/85 hover:text-paper"
                >
                  {contact.email}
                </a>
              </li>
              <li>
                <a href={contact.phoneHref} className="link-underline text-paper/85 hover:text-paper">
                  {contact.phoneDisplay}
                </a>
              </li>
              {contact.offices.map((office) => (
                <li key={office.label} className="text-paper/60">
                  <span className="block text-paper/85">{office.label}</span>
                  {office.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-7 text-sm text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} Centryx. All rights reserved.</p>
          <p>Noida · Los Angeles</p>
        </div>
      </div>
    </footer>
  );
}
