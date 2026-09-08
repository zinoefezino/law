import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Call02Icon, ArrowRight02Icon } from "@hugeicons/core-free-icons";

export default function CTABanner() {
  return (
    <section className="py-16 md:py-20 px-6">
      <div className="max-w-6xl mx-auto bg-gold-500 rounded-3xl px-8 py-14 md:px-16 md:py-16 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-semibold text-navy-950 mb-2">
            Ready to Discuss Your Case?
          </h2>
          <p className="text-navy-950/70 text-lg">
            Schedule a free, no-obligation consultation with our team today.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <Link
            href="/contact"
            className="flex items-center justify-center gap-2 bg-navy-950 text-white px-7 py-3.5 rounded-full font-medium hover:bg-navy-900 transition-colors"
          >
            Book a Consultation
            <HugeiconsIcon icon={ArrowRight02Icon} size={18} />
          </Link>

          <a
            href="tel:+18005551234"
            className="flex items-center justify-center gap-2 border border-navy-950/20 text-navy-950 px-7 py-3.5 rounded-full font-medium hover:bg-navy-950/5 transition-colors"
          >
            <HugeiconsIcon icon={Call02Icon} size={18} />
            (800) 555-1234
          </a>
        </div>
      </div>
    </section>
  );
}
