"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Call02Icon,
  Menu01Icon,
  Cancel01Icon,
  ArrowDown01Icon,
} from "@hugeicons/core-free-icons";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Practice Areas", href: "/practice-areas" },
  { label: "Attorneys", href: "/attorneys" },
  { label: "Case Results", href: "/case-results" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Utility bar */}
      <div className="hidden md:block bg-navy-950 text-white text-sm">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-10">
          <a
            href="tel:+18005551234"
            className="flex items-center gap-2 hover:text-gold-400 transition-colors"
          >
            <HugeiconsIcon icon={Call02Icon} size={16} />
            <span>(800) 555-1234</span>
          </a>
          <Link
            href="/contact"
            className="hover:text-gold-400 transition-colors"
          >
            Free Consultation
          </Link>
        </div>
      </div>

      {/* Primary nav */}
      <header
        className={`sticky top-0 z-50 bg-white transition-shadow ${
          scrolled ? "" : "shadow-none"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="font-semibold text-xl text-navy-900 tracking-tight">
              Sterling <span className="text-gold-500">&</span> Associates
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-ink-muted hover:text-navy-900 font-medium text-sm transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+18005551234"
              className="flex items-center gap-2 text-navy-900 font-medium text-sm"
            >
              <HugeiconsIcon icon={Call02Icon} size={18} />
              (800) 555-1234
            </a>
            <Link
              href="/contact"
              className="bg-navy-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-navy-800 transition-colors"
            >
              Book a Consultation
            </Link>
          </div>

          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden text-navy-900"
            aria-label="Open menu"
          >
            <HugeiconsIcon icon={Menu01Icon} size={28} />
          </button>
        </div>
      </header>

      {/* Mobile full-screen overlay */}
      <div
        className={`fixed inset-0 z-60 bg-white transition-transform duration-300 lg:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 h-20 border-b border-black/5">
          <span className="font-semibold text-xl text-navy-900">
            Sterling <span className="text-gold-500">&</span> Associates
          </span>
          <button
            onClick={() => setMobileOpen(false)}
            className="text-navy-900"
            aria-label="Close menu"
          >
            <HugeiconsIcon icon={Cancel01Icon} size={28} />
          </button>
        </div>

        <div className="flex flex-col h-[calc(100%-5rem)] justify-between overflow-y-auto">
          <nav className="flex flex-col px-6 py-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-5 border-b border-black/5 text-lg font-medium text-navy-900"
              >
                {link.label}
                <HugeiconsIcon
                  icon={ArrowDown01Icon}
                  size={20}
                  className="-rotate-90 text-ink-muted"
                />
              </Link>
            ))}
          </nav>

          <div className="px-6 py-6 border-t border-black/5 space-y-3">
            <a
              href="tel:+18005551234"
              className="flex items-center justify-center gap-2 text-navy-900 font-medium py-3"
            >
              <HugeiconsIcon icon={Call02Icon} size={18} />
              (800) 555-1234
            </a>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="block text-center bg-navy-900 text-white px-5 py-3.5 rounded-full font-medium"
            >
              Book a Consultation
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
