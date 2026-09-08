import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Building06Icon,
  FavouriteIcon,
  CarIcon,
  Briefcase01Icon,
  Home01Icon,
  ShieldUserIcon,
  ArrowRight02Icon,
} from "@hugeicons/core-free-icons";

const PRACTICE_AREAS = [
  {
    icon: Building06Icon,
    title: "Corporate Law",
    description:
      "Guidance on formation, contracts, mergers, and compliance for businesses of every size.",
  },
  {
    icon: FavouriteIcon,
    title: "Family Law",
    description:
      "Compassionate representation in divorce, custody, and other family matters.",
  },
  {
    icon: CarIcon,
    title: "Personal Injury",
    description:
      "Fighting for fair compensation after accidents, negligence, and injury.",
  },
  {
    icon: Briefcase01Icon,
    title: "Employment Law",
    description:
      "Protecting employee rights and advising employers on workplace matters.",
  },
  {
    icon: Home01Icon,
    title: "Real Estate",
    description:
      "Support through property transactions, disputes, and zoning matters.",
  },
  {
    icon: ShieldUserIcon,
    title: "Criminal Defense",
    description:
      "Strong defense strategies to protect your rights and your future.",
  },
];

export default function PracticeAreas() {
  return (
    <section className="py-20 md:py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14">
          <p className="text-gold-600 font-medium uppercase tracking-wide text-sm mb-3">
            What We Do
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold text-navy-900 mb-4">
            Practice Areas
          </h2>
          <p className="text-ink-muted text-lg leading-relaxed">
            We provide comprehensive legal services across a wide range of
            practice areas, backed by decades of combined experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRACTICE_AREAS.map((area) => (
            <Link
              key={area.title}
              href="/practice-areas"
              className="group relative bg-white border border-black/5 rounded-2xl p-8 hover:border-navy-900/20 hover:shadow-lg transition-all"
            >
              <div className="w-12 h-12 rounded-full bg-navy-900/5 flex items-center justify-center mb-6 group-hover:bg-gold-500/10 transition-colors">
                <HugeiconsIcon
                  icon={area.icon}
                  size={24}
                  className="text-navy-900 group-hover:text-gold-600 transition-colors"
                />
              </div>
              <h3 className="text-xl font-semibold text-navy-900 mb-3">
                {area.title}
              </h3>
              <p className="text-ink-muted leading-relaxed mb-6">
                {area.description}
              </p>
              <span className="flex items-center gap-2 text-sm font-medium text-navy-900 group-hover:text-gold-600 transition-colors">
                Learn More
                <HugeiconsIcon
                  icon={ArrowRight02Icon}
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
