import { HugeiconsIcon } from "@hugeicons/react";
import {
  Agreement01Icon,
  Building06Icon,
  FavouriteIcon,
  Home01Icon,
  Key01Icon,
  Money02Icon,
  ArrowRight02Icon,
} from "@hugeicons/core-free-icons";
import Reveal from "./Reveal";

const PRACTICE_AREAS = [
  {
    icon: Home01Icon,
    title: "Land and Property",
    description:
      "Buying or selling land in Delta State, checking title documents, deeds of assignment, surveys and perfection of title so your property is properly yours on paper.",
  },
  {
    icon: Building06Icon,
    title: "Company Registration",
    description:
      "CAC registration for business names and limited companies, annual returns, and changes to directors or shareholding handled from start to finish.",
  },
  {
    icon: FavouriteIcon,
    title: "Family Law",
    description:
      "Marriage dissolution, child custody and maintenance, and letters of administration, handled with care and clear guidance at every step.",
  },
  {
    icon: Money02Icon,
    title: "Debt Recovery",
    description:
      "Recovering money owed to you or your business, from demand letters and negotiation to court action where the debtor still refuses to pay.",
  },
  {
    icon: Key01Icon,
    title: "Tenancy Matters",
    description:
      "Tenancy agreements, rent disputes, quit notices and recovery of premises for landlords and tenants in Warri and across Delta State.",
  },
  {
    icon: Agreement01Icon,
    title: "Contracts and Agreements",
    description:
      "Drafting and reviewing contracts, partnership agreements and memoranda of understanding so the terms protect you before you sign.",
  },
];

export default function PracticeAreas() {
  return (
    <section id="practice-areas" className="scroll-mt-24 px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-2xl">
          <h2 className="mb-4 text-3xl font-semibold text-navy-900 md:text-4xl">
            Practice Areas
          </h2>
          <p className="text-lg leading-relaxed text-ink-muted">
            The matters clients bring to our Warri office most often. If
            your issue is not listed here, send us a message and we will
            tell you honestly whether we can help.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PRACTICE_AREAS.map((area, index) => (
            <Reveal key={area.title} delay={index * 80} className="h-full">
              <a
                href="#contact"
                className="group relative block h-full rounded-2xl border border-black/5 bg-white p-8 transition-all hover:border-navy-900/20 hover:shadow-lg"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-navy-900/5 transition-colors group-hover:bg-gold-500/10">
                  <HugeiconsIcon
                    icon={area.icon}
                    size={24}
                    className="text-navy-900 transition-colors group-hover:text-gold-600"
                  />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-navy-900">
                  {area.title}
                </h3>
                <p className="mb-6 leading-relaxed text-ink-muted">
                  {area.description}
                </p>
                <span className="flex items-center gap-2 text-sm font-medium text-navy-900 transition-colors group-hover:text-gold-600">
                  Ask about this
                  <HugeiconsIcon
                    icon={ArrowRight02Icon}
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
