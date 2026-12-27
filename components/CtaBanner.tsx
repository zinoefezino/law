import { HugeiconsIcon } from "@hugeicons/react";
import { Call02Icon, ArrowRight02Icon } from "@hugeicons/core-free-icons";
import Reveal from "./Reveal";
import { CONSULTATION_FEE, PHONE_DISPLAY, PHONE_HREF } from "./site";

export default function CTABanner() {
  return (
    <section className="px-6 py-16 md:py-20">
      <Reveal className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-between gap-8 rounded-3xl bg-gold-500 px-8 py-14 md:flex-row md:px-16 md:py-16">
          <div className="text-center md:text-left">
            <h2 className="mb-2 text-2xl font-semibold text-navy-950 md:text-3xl">
              Not sure where you stand legally?
            </h2>
            <p className="text-lg text-navy-950/70">
              Book a 45 minute consultation and leave knowing your options.
              Sample fee {CONSULTATION_FEE}.
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="flex items-center justify-center gap-2 rounded-full border border-navy-950 bg-navy-950 px-7 py-3.5 font-medium text-white transition-colors hover:border-navy-900 hover:bg-navy-900"
            >
              Book a Consultation
              <HugeiconsIcon icon={ArrowRight02Icon} size={18} />
            </a>

            <a
              href={PHONE_HREF}
              className="flex items-center justify-center gap-2 rounded-full border border-navy-950/30 bg-transparent px-7 py-3.5 font-medium text-navy-950 transition-colors hover:bg-navy-950/5"
            >
              <HugeiconsIcon icon={Call02Icon} size={18} />
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
