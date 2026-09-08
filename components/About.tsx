import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { CheckmarkCircle02Icon } from "@hugeicons/core-free-icons";

const REASONS = [
  {
    title: "Decades of Combined Experience",
    description:
      "Our attorneys bring over 25 years of courtroom and negotiation experience to every case.",
  },
  {
    title: "Personalized Attention",
    description:
      "You'll work directly with your attorney never passed off to a paralegal or call center.",
  },
  {
    title: "Proven Track Record",
    description:
      "A history of favorable outcomes and settlements across a wide range of practice areas.",
  },
  {
    title: "Clear, Honest Communication",
    description:
      "We explain your options in plain language and keep you informed at every stage.",
  },
];

export default function About() {
  return (
    <section className="py-20 md:py-28 px-6 bg-navy-950/2">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <div className="relative aspect-4/5 rounded-2xl overflow-hidden">
          <Image
            src="/team.jpg"
            alt="Sterling & Associates team"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            loading="lazy"
            className="object-cover"
          />
        </div>

        <div>
          <p className="text-gold-600 font-medium uppercase tracking-wide text-sm mb-3">
            Why Choose Us
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold text-navy-900 mb-5">
            Legal Representation You Can Trust
          </h2>
          <p className="text-ink-muted text-lg leading-relaxed mb-10">
            For over two decades, Sterling &amp; Associates has stood beside
            clients through their most challenging legal matters combining deep
            expertise with a genuine commitment to every case we take on.
          </p>

          <div className="space-y-6">
            {REASONS.map((reason) => (
              <div key={reason.title} className="flex gap-4">
                <HugeiconsIcon
                  icon={CheckmarkCircle02Icon}
                  size={22}
                  className="text-gold-600 shrink-0 mt-1"
                />
                <div>
                  <h3 className="font-semibold text-navy-900 mb-1">
                    {reason.title}
                  </h3>
                  <p className="text-ink-muted leading-relaxed">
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
