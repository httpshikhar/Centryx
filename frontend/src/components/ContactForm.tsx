"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { contact, services } from "@/data/site";

const fieldClass =
  "mt-2 w-full rounded-lg border border-fg/15 bg-page/70 px-4 py-3 text-base text-fg placeholder:text-fg/45 transition-colors focus:border-cobalt focus:outline-none disabled:cursor-not-allowed disabled:opacity-70";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (status === "submitting") {
      return;
    }

    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") ?? ""),
          email: String(data.get("email") ?? ""),
          company: String(data.get("company") ?? ""),
          service: String(data.get("service") ?? ""),
          message: String(data.get("message") ?? ""),
          website: String(data.get("website") ?? ""),
        }),
      });

      if (!response.ok) {
        if (response.status === 503) {
          setErrorMessage(
            `The form is temporarily unavailable. Please email ${contact.email} or call ${contact.phoneDisplay} instead.`
          );
        } else if (response.status === 429) {
          setErrorMessage(
            "You have sent several messages in a short time. Please wait a few minutes and try again."
          );
        } else {
          setErrorMessage(
            `We could not send your message. Check the fields and try again, or email ${contact.email}.`
          );
        }

        setStatus("error");

        return;
      }

      form.reset();
      setStatus("success");
    } catch {
      setErrorMessage(
        `We could not reach the server. Check your connection and try again, or email ${contact.email}.`
      );
      setStatus("error");
    }
  }

  return (
    <div>
      {status === "success" ? (
        <div
          role="status"
          className="mb-6 flex items-start gap-3 rounded-xl border border-cobalt/30 bg-cobalt/10 px-4 py-3.5 text-sm leading-relaxed text-fg"
        >
          <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-cobalt" aria-hidden="true" />
          <span>
            Thanks — your enquiry has been received. We will get back to you by email or phone.
          </span>
        </div>
      ) : null}

      {status === "error" && errorMessage ? (
        <div
          role="alert"
          className="mb-6 rounded-xl border border-ember/35 bg-ember/10 px-4 py-3.5 text-sm leading-relaxed text-fg"
        >
          {errorMessage}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate={false}>
        <fieldset
          disabled={status === "submitting"}
          className="grid gap-5 border-0 p-0 sm:grid-cols-2"
        >
          <legend className="sr-only">Project enquiry</legend>

          <div className="hidden" aria-hidden="true">
            <label>
              Website
              <input type="text" name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <label className="block text-sm font-medium text-fg/75">
            Name
            <input
              type="text"
              name="name"
              required
              minLength={2}
              maxLength={100}
              autoComplete="name"
              placeholder="Your name"
              className={fieldClass}
            />
          </label>

          <label className="block text-sm font-medium text-fg/75">
            Email
            <input
              type="email"
              name="email"
              required
              maxLength={254}
              autoComplete="email"
              placeholder="you@company.com"
              className={fieldClass}
            />
          </label>

          <label className="block text-sm font-medium text-fg/75">
            Company
            <span className="font-normal text-fg/60"> (optional)</span>
            <input
              type="text"
              name="company"
              maxLength={120}
              autoComplete="organization"
              placeholder="Company name"
              className={fieldClass}
            />
          </label>

          <label className="block text-sm font-medium text-fg/75">
            What do you need?
            <select name="service" required defaultValue="" className={fieldClass}>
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

          <label className="block text-sm font-medium text-fg/75 sm:col-span-2">
            Project details
            <textarea
              name="message"
              required
              minLength={10}
              maxLength={4000}
              rows={5}
              placeholder="What are you trying to build or improve?"
              className={`${fieldClass} resize-y`}
            />
          </label>

          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-fg px-7 text-base font-medium text-page transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-65 sm:w-auto"
            >
              {status === "submitting" ? "Sending…" : "Send enquiry"}
              <ArrowUpRight size={18} aria-hidden="true" />
            </button>
          </div>
        </fieldset>
      </form>
    </div>
  );
}
