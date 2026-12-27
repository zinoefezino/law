"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Call02Icon,
  Clock01Icon,
  Location01Icon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons";
import Reveal from "./Reveal";
import {
  CONSULTATION_FEE,
  OFFICE_ADDRESS,
  PHONE_DISPLAY,
  PHONE_HREF,
  whatsappLink,
} from "./site";

const MATTERS = [
  "Land and Property",
  "Company Registration (CAC)",
  "Family Law",
  "Debt Recovery",
  "Tenancy Matters",
  "Contracts and Agreements",
  "Something else",
];

const inputClass =
  "w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-ink placeholder:text-ink-muted/60 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/30";

export default function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [matter, setMatter] = useState(MATTERS[0]);
  const [preferred, setPreferred] = useState("");
  const [details, setDetails] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const lines = [
      "Hello Sterling & Associates, I would like to book a consultation.",
      "",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Matter: ${matter}`,
    ];
    if (preferred.trim()) lines.push(`Preferred time: ${preferred.trim()}`);
    if (details.trim()) lines.push("", details.trim());
    lines.push("", `Sample consultation fee noted: ${CONSULTATION_FEE}.`);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  return (
    <section id="contact" className="scroll-mt-24 bg-navy-950/[0.02] px-6 py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="mb-5 text-3xl font-semibold text-navy-900 md:text-4xl">
            Book a Consultation
          </h2>
          <p className="mb-8 text-lg leading-relaxed text-ink-muted">
            Tell us a little about your matter and we will confirm a time
            on WhatsApp. A 45 minute consultation is {CONSULTATION_FEE} on
            this sample site, in person at our Warri office or on a call.
          </p>

          <ul className="mb-10 space-y-5">
            <li className="flex items-start gap-3">
              <HugeiconsIcon
                icon={Location01Icon}
                size={20}
                className="mt-0.5 shrink-0 text-gold-600"
              />
              <span className="text-ink-muted">
                {OFFICE_ADDRESS}
                <span className="block text-sm">Sample address</span>
              </span>
            </li>
            <li className="flex items-center gap-3">
              <HugeiconsIcon
                icon={Call02Icon}
                size={20}
                className="shrink-0 text-gold-600"
              />
              <a href={PHONE_HREF} className="text-ink-muted hover:text-navy-900">
                {PHONE_DISPLAY}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <HugeiconsIcon
                icon={Clock01Icon}
                size={20}
                className="shrink-0 text-gold-600"
              />
              <span className="text-ink-muted">
                Monday to Friday, 9am to 5pm. Saturday by appointment.
              </span>
            </li>
          </ul>

          <Reveal>
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
              <Image
                src="/hero2.jpg"
                alt="Scales of justice"
                width={1200}
                height={750}
                sizes="(max-width: 1024px) 100vw, 50vw"
                quality={65}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
        </div>

        <Reveal>
          <form
            onSubmit={onSubmit}
            className="rounded-3xl border border-black/5 bg-white p-8 shadow-sm"
          >
            <div className="space-y-5">
              <div>
                <label htmlFor="consult-name" className="mb-2 block text-sm font-medium text-navy-900">
                  Your name
                </label>
                <input
                  id="consult-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Mrs. Adaeze Nwosu"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="consult-phone" className="mb-2 block text-sm font-medium text-navy-900">
                  Phone number
                </label>
                <input
                  id="consult-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 0803 000 0000"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="consult-matter" className="mb-2 block text-sm font-medium text-navy-900">
                  What is it about?
                </label>
                <select
                  id="consult-matter"
                  value={matter}
                  onChange={(e) => setMatter(e.target.value)}
                  className={inputClass}
                >
                  {MATTERS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="consult-preferred" className="mb-2 block text-sm font-medium text-navy-900">
                  Preferred day or time (optional)
                </label>
                <input
                  id="consult-preferred"
                  type="text"
                  value={preferred}
                  onChange={(e) => setPreferred(e.target.value)}
                  placeholder="e.g. Thursday morning"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="consult-details" className="mb-2 block text-sm font-medium text-navy-900">
                  A few details (optional)
                </label>
                <textarea
                  id="consult-details"
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Briefly describe your matter. Please do not share sensitive documents here."
                  className={inputClass}
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-navy-900 bg-navy-900 px-7 py-3.5 font-medium text-white transition-colors hover:border-navy-800 hover:bg-navy-800"
              >
                <HugeiconsIcon
                  icon={WhatsappIcon}
                  size={20}
                  className="text-gold-400"
                />
                Send on WhatsApp
              </button>
              <p className="text-center text-sm text-ink-muted">
                This opens WhatsApp with your details filled in. Nothing
                is sent until you press send there.
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
