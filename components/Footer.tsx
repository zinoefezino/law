import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Call02Icon,
  Mail01Icon,
  Location01Icon,
  Linkedin01Icon,
  NewTwitterIcon,
  FacebookIcon,
} from "@hugeicons/core-free-icons";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Practice Areas", href: "/practice-areas" },
  { label: "Attorneys", href: "/attorneys" },
  { label: "Case Results", href: "/case-results" },
  { label: "Contact", href: "/contact" },
];

const PRACTICE_LINKS = [
  "Corporate Law",
  "Family Law",
  "Personal Injury",
  "Employment Law",
  "Real Estate",
  "Criminal Defense",
];

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white/70 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-14">
        <div>
          <p className="text-white font-semibold text-xl mb-4">
            Sterling <span className="text-gold-500">&</span> Associates
          </p>
          <p className="text-sm leading-relaxed mb-6">
            Dedicated legal representation you can trust — serving clients with
            integrity for over 25 years.
          </p>
          <div className="flex gap-3">
            <a
              href="#"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold-500 hover:text-navy-950 transition-colors"
            >
              <HugeiconsIcon icon={Linkedin01Icon} size={16} />
            </a>

            <a
              href="#"
              aria-label="Twitter"
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold-500 hover:text-navy-950 transition-colors"
            >
              <HugeiconsIcon icon={NewTwitterIcon} size={16} />
            </a>

            <a
              href="#"
              aria-label="Facebook"
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold-500 hover:text-navy-950 transition-colors"
            >
              <HugeiconsIcon icon={FacebookIcon} size={16} />
            </a>
          </div>
        </div>

        <div>
          <p className="text-white font-semibold mb-5">Quick Links</p>
          <ul className="space-y-3 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="hover:text-gold-400 transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-white font-semibold mb-5">Practice Areas</p>
          <ul className="space-y-3 text-sm">
            {PRACTICE_LINKS.map((label) => (
              <li key={label}>
                <Link
                  href="/practice-areas"
                  className="hover:text-gold-400 transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-white font-semibold mb-5">Contact Us</p>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <HugeiconsIcon
                icon={Location01Icon}
                size={18}
                className="text-gold-500 mt-0.5 shrink-0"
              />
              <span>1200 Legal Plaza, Suite 400, Metropolis, ST 10001</span>
            </li>
            <li className="flex items-center gap-3">
              <HugeiconsIcon
                icon={Call02Icon}
                size={18}
                className="text-gold-500 shrink-0"
              />
              <a href="tel:+18005551234" className="hover:text-gold-400">
                (800) 555-1234
              </a>
            </li>
            <li className="flex items-center gap-3">
              <HugeiconsIcon
                icon={Mail01Icon}
                size={18}
                className="text-gold-500 shrink-0"
              />

              <a
                href="mailto:contact@sterlinglaw.com"
                className="hover:text-gold-400"
              >
                contact@sterlinglaw.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50">
        <p>
          © {new Date().getFullYear()} Sterling & Associates. All rights
          reserved.
        </p>
        <div className="flex gap-6">
          <Link href="/privacy" className="hover:text-gold-400">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-gold-400">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}
