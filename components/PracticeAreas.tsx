import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";

/*
 * Practice areas as a numbered editorial index with hairline dividers,
 * not the icon card grid the other samples use. Rows are text, so they
 * are not scroll-animated; only the arrow disc responds on hover.
 */
const PRACTICE_AREAS = [
  {
    title: "Land and Property",
    description:
      "Buying or selling land in Delta State, checking title documents, deeds of assignment, surveys and perfection of title so your property is properly yours on paper.",
  },
  {
    title: "Company Registration",
    description:
      "CAC registration for business names and limited companies, annual returns, and changes to directors or shareholding handled from start to finish.",
  },
  {
    title: "Family Law",
    description:
      "Marriage dissolution, child custody and maintenance, and letters of administration, handled with care and clear guidance at every step.",
  },
  {
    title: "Debt Recovery",
    description:
      "Recovering money owed to you or your business, from demand letters and negotiation to court action where the debtor still refuses to pay.",
  },
  {
    title: "Tenancy Matters",
    description:
      "Tenancy agreements, rent disputes, quit notices and recovery of premises for landlords and tenants in Warri and across Delta State.",
  },
  {
    title: "Contracts and Agreements",
    description:
      "Drafting and reviewing contracts, partnership agreements and memoranda of understanding so the terms protect you before you sign.",
  },
];

export default function PracticeAreas() {
  return (
    <section id="practice-areas" className="scroll-mt-24 px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
          <h2 className="text-3xl font-semibold text-navy-900 md:text-4xl">
            Practice Areas
          </h2>
          <p className="max-w-md text-lg leading-relaxed text-ink-muted">
            The matters clients bring to our Warri office most often. If
            yours is not listed, send us a message and we will tell you
            honestly whether we can help.
          </p>
        </div>

        <div className="border-t border-black/10">
          {PRACTICE_AREAS.map((area, index) => (
            <a
              key={area.title}
              href="#contact"
              aria-label={`Ask about ${area.title}`}
              className="group grid grid-cols-[2.75rem_1fr_auto] items-start gap-x-3 gap-y-2 border-b border-black/10 px-2 py-7 transition-colors hover:bg-navy-950/[0.02] sm:gap-x-6 lg:grid-cols-[4.5rem_17rem_1fr_auto] lg:items-baseline lg:py-8"
            >
              <span className="font-serif text-lg text-gold-600">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-xl font-semibold text-navy-900 lg:text-2xl">
                {area.title}
              </h3>
              <p className="col-span-2 col-start-2 leading-relaxed text-ink-muted lg:col-span-1 lg:col-start-3">
                {area.description}
              </p>
              <span className="col-start-3 row-start-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-navy-900/15 text-navy-900 transition-colors group-hover:border-gold-500 group-hover:bg-gold-500 group-hover:text-navy-950 lg:col-start-4">
                <HugeiconsIcon
                  icon={ArrowRight02Icon}
                  size={17}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
