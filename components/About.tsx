import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { CheckmarkCircle02Icon } from "@hugeicons/core-free-icons";
import Reveal from "./Reveal";

const REASONS = [
  {
    title: "Local knowledge that matters",
    description:
      "We work with Delta State land records, courts and registries every week, so we know the process and where delays usually come from.",
  },
  {
    title: "You speak with your attorney",
    description:
      "The attorney handling your matter is the person who updates you, on the phone or on WhatsApp, not a call centre.",
  },
  {
    title: "Fees agreed before we start",
    description:
      "You will know what a matter will cost before we begin, and we will tell you early if anything is likely to change that.",
  },
  {
    title: "Plain language, always",
    description:
      "We explain your options and the likely outcome in words you can act on, and we keep you informed at every stage.",
  },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-navy-950/[0.02] px-6 py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl sm:aspect-[4/3] lg:aspect-[4/5]">
            <Image
              src="/team.jpg"
              alt="The Sterling & Associates team at work"
              width={1200}
              height={1500}
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={70}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>

        <div>
          <h2 className="mb-5 text-3xl font-semibold text-navy-900 md:text-4xl">
            A Warri law firm clients can actually reach
          </h2>
          <p className="mb-10 text-lg leading-relaxed text-ink-muted">
            Sterling &amp; Associates is a small firm in Warri, Delta
            State, built for the legal issues people and businesses here
            face most: land documents, company registration, family
            matters, tenancy disputes and money owed. Small means your
            matter gets attention, not a queue number.
          </p>

          <div className="space-y-6">
            {REASONS.map((reason) => (
              <div key={reason.title} className="flex gap-4">
                <HugeiconsIcon
                  icon={CheckmarkCircle02Icon}
                  size={22}
                  className="mt-1 shrink-0 text-gold-600"
                />
                <div>
                  <h3 className="mb-1 font-semibold text-navy-900">
                    {reason.title}
                  </h3>
                  <p className="leading-relaxed text-ink-muted">
                    {reason.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
