"use client";

import { FormEvent, useMemo, useState } from "react";
import { Mail, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { examInterestOptions } from "@/content/cta";
import { institute } from "@/content/institute";
import { phoneHref } from "@/lib/utils";

type InquiryFormProps = {
  context: "admissions" | "contact";
};

export function InquiryForm({ context }: InquiryFormProps) {
  const [status, setStatus] = useState<"idle" | "ready">("idle");
  const subject = context === "admissions" ? "PAHAL admission enquiry" : "PAHAL course enquiry";
  const mailtoHref = useMemo(() => {
    const body = [
      "Hello PAHAL team,",
      "",
      "I would like to discuss my Banking / Insurance preparation.",
      "",
      "Name:",
      "Phone:",
      "Exam interest:",
      "Message:"
    ].join("\n");

    return `mailto:${institute.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [subject]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("ready");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[2rem] border border-midnight/8 bg-white p-7 shadow-luxury"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-oxblood">Inquiry flow</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-midnight">Plan the conversation</h2>
        </div>
        <span className="rounded-full bg-gold/12 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-oxblood">
          Static safe
        </span>
      </div>

      <p className="mt-4 text-sm leading-7 text-graphite/70">
        For immediate guidance, call directly. This static form helps shape your enquiry and can later be connected to a verified lead system.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-oxblood">Name</span>
          <input
            name="name"
            autoComplete="name"
            placeholder="Your name"
            className="mt-2 h-12 w-full rounded-2xl border border-midnight/10 bg-mist px-4 text-sm text-midnight transition focus:border-gold focus:bg-white"
          />
        </label>
        <label className="block">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-oxblood">Phone</span>
          <input
            name="phone"
            inputMode="tel"
            autoComplete="tel"
            placeholder="Your phone number"
            className="mt-2 h-12 w-full rounded-2xl border border-midnight/10 bg-mist px-4 text-sm text-midnight transition focus:border-gold focus:bg-white"
          />
        </label>
        <label className="block">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-oxblood">Exam interest</span>
          <select
            name="interest"
            defaultValue=""
            className="mt-2 h-12 w-full rounded-2xl border border-midnight/10 bg-mist px-4 text-sm text-midnight transition focus:border-gold focus:bg-white"
          >
            <option value="" disabled>
              Choose a pathway
            </option>
            {examInterestOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-oxblood">Message</span>
          <input
            name="message"
            placeholder="Your question"
            className="mt-2 h-12 w-full rounded-2xl border border-midnight/10 bg-mist px-4 text-sm text-midnight transition focus:border-gold focus:bg-white"
          />
        </label>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-gold px-6 text-sm font-bold text-obsidian shadow-gold transition hover:bg-champagne"
        >
          Prepare My Enquiry
        </button>
        <ButtonLink href={phoneHref(institute.primaryPhone)} className="gap-2">
          <Phone aria-hidden="true" className="h-4 w-4" />
          Call Now
        </ButtonLink>
        <ButtonLink href={mailtoHref} variant="ghost" className="gap-2">
          <Mail aria-hidden="true" className="h-4 w-4" />
          Open Email
        </ButtonLink>
      </div>

      {status === "ready" ? (
        <div className="mt-5 rounded-2xl border border-gold/24 bg-gold/10 p-4 text-sm leading-7 text-graphite">
          Your details are not stored on this static website. Please call PAHAL or open the prepared email to continue.
        </div>
      ) : null}
    </form>
  );
}
