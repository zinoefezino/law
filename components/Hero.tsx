import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { CONSULTATION_FEE } from "./site";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[92svh] w-full scroll-mt-24 items-center overflow-hidden"
    >
      <Image
        src="/hero.jpg"
        alt="Courtroom interior"
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        quality={70}
        className="object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-r from-navy-950/90 via-navy-950/70 to-navy-950/30" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24">
        <div className="max-w-xl">
          <h1 className="mb-6 text-4xl leading-tight font-semibold text-white md:text-5xl lg:text-6xl">
            Clear legal help for land, business and family matters in Warri
          </h1>
          <p className="mb-8 text-lg leading-relaxed text-white/80">
            Sterling &amp; Associates helps individuals, families and
            businesses across Delta State with property documents, company
            registration, tenancy issues and debt recovery, explained in
            plain language from the first meeting.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="flex items-center gap-2 rounded-full border border-gold-500 bg-gold-500 px-7 py-3.5 font-medium text-navy-950 transition-colors hover:border-gold-400 hover:bg-gold-400"
            >
              Book a Consultation
              <HugeiconsIcon icon={ArrowRight02Icon} size={18} />
            </a>
            <a
              href="#practice-areas"
              className="flex items-center gap-2 rounded-full border border-white/40 bg-transparent px-7 py-3.5 font-medium text-white transition-colors hover:bg-white/10"
            >
              Our Practice Areas
            </a>
          </div>
          <p className="mt-6 text-sm text-white/70">
            Sample consultation fee {CONSULTATION_FEE} for a 45 minute
            session, in person or on a call.
          </p>
        </div>
      </div>
    </section>
  );
}
