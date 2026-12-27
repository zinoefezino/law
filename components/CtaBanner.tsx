import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { Call02Icon, Calendar03Icon } from "@hugeicons/core-free-icons";
import { CONSULTATION_FEE, PHONE_DISPLAY, PHONE_HREF } from "./site";

/*
 * Final call to action as a full-bleed photograph (the lady of justice
 * statue, used nowhere else on the page) under a deep navy overlay,
 * with the fee and hours on a ruled line beneath the headline. Text
 * is not animated.
 */
export default function CTABanner() {
  return (
    <section className="relative overflow-hidden">
      <Image
        src="/hero4.jpg"
        alt=""
        fill
        sizes="100vw"
        quality={65}
        loading="lazy"
        className="-scale-x-100 object-cover"
        style={{ objectPosition: "82% 45%" }}
      />
      <div className="absolute inset-0 bg-linear-to-r from-navy-950/94 via-navy-950/78 to-navy-950/38" />

      <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
        <h2 className="max-w-2xl text-4xl leading-tight font-semibold text-white md:text-5xl">
          Not sure where you stand legally?
        </h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">
          Book a consultation and leave knowing your options, the likely
          timeline and what it will cost.
        </p>

        <div className="mt-12 flex flex-col gap-8 border-t border-white/15 pt-10 md:flex-row md:items-center md:justify-between">
          <p className="leading-relaxed text-white/70">
            Sample consultation {CONSULTATION_FEE} · 45 minutes
            <span className="block">
              In person in Warri, or on a call from anywhere in Delta State.
            </span>
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="flex items-center gap-3 rounded-full border border-gold-500 bg-gold-500 py-2 pr-7 pl-2 font-medium text-navy-950 transition-colors hover:border-gold-400 hover:bg-gold-400"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-950 text-gold-400">
                <HugeiconsIcon icon={Calendar03Icon} size={18} />
              </span>
              Book a Consultation
            </a>
            <a
              href={PHONE_HREF}
              className="flex items-center gap-2.5 rounded-full border border-white/40 bg-transparent px-7 py-3.5 font-medium text-white transition-colors hover:bg-white/10"
            >
              <HugeiconsIcon
                icon={Call02Icon}
                size={18}
                className="text-gold-400"
              />
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
