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

export default function Footer() {
  return (
    <footer className="bg-navy-950 px-6 pt-16 pb-24 md:pb-8 text-white/70">
      <div className="mx-auto mb-14 grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-4">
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
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 transition-colors hover:border-gold-500 hover:bg-gold-500 hover:text-navy-950"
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
                className="mt-0.5 shrink-0 text-gold-500"
              />
              <span>
                {OFFICE_ADDRESS}
                <span className="block text-white/40">Sample address</span>
              </span>
            </li>
            <li className="flex items-center gap-3">
              <HugeiconsIcon
                icon={Call02Icon}
                size={18}
                className="shrink-0 text-gold-500"
              />
              <a href={PHONE_HREF} className="hover:text-gold-400">
                {PHONE_DISPLAY}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 md:flex-row">
        <p>
          © {new Date().getFullYear()} Sterling &amp; Associates. All rights
          reserved.
        </p>
        <p>
          Sample website by{" "}
          <a
            href="https://www.zeewebstudio.com/samples"
            className="font-medium text-white/70 underline underline-offset-2 hover:text-gold-400"
          >
            Zee Web Studio
          </a>
        </p>
      </div>
    </footer>
  );
}
