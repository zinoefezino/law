"use client";

import { useState, useEffect } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Call02Icon,
  Menu01Icon,
  Cancel01Icon,
  ArrowDown01Icon,
  Calendar03Icon,
  Location01Icon,
} from "@hugeicons/core-free-icons";
import { PHONE_DISPLAY, PHONE_HREF } from "./site";

/* One page site: every link is an anchor to a section on this page. */
const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Practice Areas", href: "#practice-areas" },
  { label: "About", href: "#about" },
  { label: "Our Attorneys", href: "#attorneys" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Sample bar: slim, static (scrolls away; only the header below
          is sticky). One line at 360px, no wrapping. */}
      <a
        href="https://www.zeewebstudio.com/samples"
        className="block w-full max-w-full overflow-hidden bg-navy-950 px-4 py-1.5 text-center text-[13px] leading-5 whitespace-nowrap text-white transition-colors hover:bg-navy-800"
      >
        Sample website by{" "}
        <span className="font-semibold underline underline-offset-2">
          Zee Web Studio
        </span>
      </a>

      {/* Utility bar */}
      <div className="hidden bg-navy-900 text-sm text-white md:block">
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-6">
          <span className="flex items-center gap-2">
            <HugeiconsIcon icon={Location01Icon} size={16} />
            <span>Warri, Delta State</span>
          </span>
          <a
            href={PHONE_HREF}
            className="flex items-center gap-2 transition-colors hover:text-gold-400"
          >
            <HugeiconsIcon icon={Call02Icon} size={16} />
            <span>{PHONE_DISPLAY}</span>
          </a>
        </div>
      </div>

      {/* Primary nav */}
      <header className="sticky top-0 z-50 w-full border-b border-black/5 bg-white">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <a href="#home" className="flex shrink-0 items-center gap-2">
            <span className="text-lg font-semibold tracking-tight text-navy-900 sm:text-xl">
              Sterling &amp; Associates
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink-muted transition-colors hover:text-navy-900"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <a
              href="#contact"
              className="flex items-center gap-2 rounded-full border border-navy-900 bg-navy-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-navy-800 hover:bg-navy-800"
            >
              <HugeiconsIcon
                icon={Calendar03Icon}
                size={16}
                className="text-gold-400"
              />
              Book a Consultation
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(true)}
            className="text-navy-900 lg:hidden"
            aria-label="Open menu"
          >
            <HugeiconsIcon icon={Menu01Icon} size={28} />
          </button>
        </div>
      </header>

      {/* Mobile full screen overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-white transition-transform duration-300 lg:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-black/5 px-6">
          <span className="text-lg font-semibold text-navy-900">
            Sterling &amp; Associates
          </span>
          <button
            onClick={() => setMobileOpen(false)}
            className="text-navy-900"
            aria-label="Close menu"
          >
            <HugeiconsIcon icon={Cancel01Icon} size={28} />
          </button>
        </div>

        <div className="flex h-[calc(100%-5rem)] flex-col justify-between overflow-y-auto">
          <nav className="flex flex-col px-6 py-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between border-b border-black/5 py-5 text-lg font-medium text-navy-900"
              >
                {link.label}
                <HugeiconsIcon
                  icon={ArrowDown01Icon}
                  size={20}
                  className="-rotate-90 text-ink-muted"
                />
              </a>
            ))}
          </nav>

          <div className="space-y-3 border-t border-black/5 px-6 py-6">
            <a
              href={PHONE_HREF}
              className="flex items-center justify-center gap-2 py-3 font-medium text-navy-900"
            >
              <HugeiconsIcon icon={Call02Icon} size={18} />
              {PHONE_DISPLAY}
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full border border-navy-900 bg-navy-900 px-5 py-3.5 font-medium text-white"
            >
              <HugeiconsIcon
                icon={Calendar03Icon}
                size={18}
                className="text-gold-400"
              />
              Book a Consultation
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
