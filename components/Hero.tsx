import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon, Calendar03Icon } from "@hugeicons/core-free-icons";

/*
 * Hero kept deliberately spare: one short headline, one short line of
 * subcopy and two buttons over the courtroom photograph. The sample
 * consultation fee lives in the sections below, not here.
 */
export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[88svh] w-full scroll-mt-24 items-center overflow-hidden"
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
      <div className="absolute inset-0 bg-linear-to-r from-navy-950/90 via-navy-950/65 to-navy-950/25" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-28 md:py-36">
        <div className="max-w-2xl">
          <h1 className="text-5xl leading-[1.05] font-semibold text-white md:text-6xl lg:text-7xl">
            Clear legal help, close to home.
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-white/80 md:text-xl">
            Land, business and family matters in Warri, explained in plain
            language.
          </p>
          <div className="mt-11 flex flex-wrap gap-4">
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
              href="#practice-areas"
              className="group flex items-center gap-2.5 rounded-full border border-white/40 bg-transparent px-7 py-3.5 font-medium text-white transition-colors hover:bg-white/10"
            >
              Our Practice Areas
              <HugeiconsIcon
                icon={ArrowRight02Icon}
                size={18}
                className="text-gold-400 transition-transform group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
