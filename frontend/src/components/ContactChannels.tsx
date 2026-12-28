import { Mail, MapPin, Phone } from "lucide-react";
import { contact } from "@/data/site";
import { cn } from "@/lib/utils";

interface ContactChannelsProps {
  className?: string;
}

export function ContactChannels({ className }: ContactChannelsProps) {
  return (
    <ul className={cn("space-y-5", className)}>
      <li>
        <a
          href={`mailto:${contact.email}`}
          className="group flex items-start gap-4 text-fg transition-colors hover:text-cobalt"
        >
          <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full border border-fg/15 text-cobalt transition-colors group-hover:border-cobalt group-hover:bg-cobalt group-hover:text-white">
            <Mail size={17} aria-hidden="true" />
          </span>
          <span>
            <span className="block text-sm text-fg/60">Email</span>
            <span className="mt-0.5 block text-lg font-medium">{contact.email}</span>
          </span>
        </a>
      </li>
      <li>
        <a
          href={contact.phoneHref}
          className="group flex items-start gap-4 text-fg transition-colors hover:text-cobalt"
        >
          <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full border border-fg/15 text-cobalt transition-colors group-hover:border-cobalt group-hover:bg-cobalt group-hover:text-white">
            <Phone size={17} aria-hidden="true" />
          </span>
          <span>
            <span className="block text-sm text-fg/60">Phone</span>
            <span className="mt-0.5 block text-lg font-medium">{contact.phoneDisplay}</span>
          </span>
        </a>
      </li>
      {contact.offices.map((office) => (
        <li key={office.label} className="flex items-start gap-4">
          <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full border border-fg/15 text-cobalt">
            <MapPin size={17} aria-hidden="true" />
          </span>
          <span>
            <span className="block text-sm text-fg/60">{office.label}</span>
            <span className="mt-0.5 block text-lg font-medium leading-snug">
              {office.lines.join(", ")}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}
