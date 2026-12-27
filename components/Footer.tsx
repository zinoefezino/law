import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Call02Icon,
  Location01Icon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons";
import {
  OFFICE_ADDRESS,
  PHONE_DISPLAY,
  PHONE_HREF,
  whatsappLink,
} from "./site";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Practice Areas", href: "#practice-areas" },
  { label: "About", href: "#about" },
  { label: "Our Attorneys", href: "#attorneys" },
  { label: "Contact", href: "#contact" },
];

const PRACTICE_LINKS = [
  "Land and Property",
  "Company Registration",
  "Family Law",
  "Debt Recovery",
  "Tenancy Matters",
  "Contracts and Agreements",
];

/*
 * Footer over the courtroom photograph under a deep navy overlay,
 * closing with the firm name set at display size. Links, contact
 * details and the sample credit stay readable above it.
 */
export default function Footer() {
  return (
    <footer className="relative overflow-hidden px-6 pt-16 pb-24 text-white/75 md:pb-8">
      <Image
        src="/hero.jpg"
        alt=""
        fill
        sizes="100vw"
        quality={60}
        loading="lazy"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-navy-950/92" />
      <div className="absolute inset-0 bg-linear-to-b from-navy-950/60 via-transparent to-navy-950/80" />

      <div className="relative mx-auto mb-16 grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-4">
        <div>
          <p className="mb-4 text-xl font-semibold text-white">
            Sterling &amp; Associates
          </p>
          <p className="mb-6 text-sm leading-relaxed">
            A Warri law firm for land, business and family matters across
            Delta State, with clear fees and plain language advice.
          </p>
          <a
            href={whatsappLink(
              "Hello Sterling & Associates, I would like to book a consultation.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Sterling & Associates on WhatsApp"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:border-gold-500 hover:bg-gold-500 hover:text-navy-950"
          >
            <HugeiconsIcon icon={WhatsappIcon} size={18} />
          </a>
        </div>

        <div>
          <p className="mb-5 font-semibold text-white">Quick Links</p>
          <ul className="space-y-3 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-gold-400">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-5 font-semibold text-white">Practice Areas</p>
          <ul className="space-y-3 text-sm">
            {PRACTICE_LINKS.map((label) => (
              <li key={label}>
                <a
                  href="#practice-areas"
                  className="transition-colors hover:text-gold-400"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-5 font-semibold text-white">Contact Us</p>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <HugeiconsIcon
                icon={Location01Icon}
                size={18}
                className="mt-0.5 shrink-0 text-gold-400"
              />
              <span>
                {OFFICE_ADDRESS}
                <span className="block text-white/50">Sample address</span>
              </span>
            </li>
            <li className="flex items-center gap-3">
              <HugeiconsIcon
                icon={Call02Icon}
                size={18}
                className="shrink-0 text-gold-400"
              />
              <a href={PHONE_HREF} className="hover:text-gold-400">
                {PHONE_DISPLAY}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="relative mx-auto max-w-7xl text-center font-serif text-[clamp(3.25rem,14.5vw,12.5rem)] leading-[0.92] font-semibold tracking-[-0.01em] whitespace-nowrap text-white"
      >
        <span className="block">Sterling &amp;</span>
        <span className="block">Associates</span>
      </p>

      <div className="relative mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/60 md:flex-row">
        <p>
          © {new Date().getFullYear()} Sterling &amp; Associates. All rights
          reserved.
        </p>
        <p>
          Sample website by{" "}
          <a
            href="https://www.zeewebstudio.com/samples"
            className="font-medium text-white/80 underline underline-offset-2 hover:text-gold-400"
          >
            Zee Web Studio
          </a>
        </p>
      </div>
    </footer>
  );
}
