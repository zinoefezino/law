import Image from "next/image";
import Reveal from "./Reveal";

/*
 * Reasons set as ruled editorial entries with serif numerals rather
 * than a tick checklist. Sample figures from the old stats strip are
 * kept here as one labelled prose line.
 */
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
    <section
      id="about"
      className="scroll-mt-24 bg-navy-950/[0.02] px-6 py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl lg:aspect-[4/5]">
            <Image
              src="/team.jpg"
              alt="The Sterling & Associates team at work"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={65}
              loading="lazy"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </div>
        </Reveal>

        <div>
          <h2 className="mb-5 text-3xl font-semibold text-navy-900 md:text-4xl">
            A Warri law firm clients can actually reach
          </h2>
          <p className="mb-6 text-lg leading-relaxed text-ink-muted">
            Sterling &amp; Associates is a small firm in Warri, Delta
            State, built for the legal issues people and businesses here
            face most: land documents, company registration, family
            matters, tenancy disputes and money owed. Small means your
            matter gets attention, not a queue number.
          </p>
          <p className="mb-10 border-l-2 border-gold-500 pl-4 leading-relaxed text-ink-muted">
            Sample figures: 150+ client matters handled, including 80+
            CAC registrations and 60+ property transactions, by a team
            of four attorneys.
          </p>

          <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
            {REASONS.map((reason, index) => (
              <div key={reason.title} className="border-t border-black/10 pt-5">
                <span className="font-serif text-base text-gold-600">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 mb-1 font-semibold text-navy-900">
                  {reason.title}
                </h3>
                <p className="leading-relaxed text-ink-muted">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
