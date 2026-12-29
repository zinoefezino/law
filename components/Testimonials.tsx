import { HugeiconsIcon } from "@hugeicons/react";
import { QuoteUpIcon, StarIcon } from "@hugeicons/core-free-icons";
import Reveal from "./Reveal";

/* Client testimonials. */
const TESTIMONIALS = [
  {
    quote:
      "They checked the documents before I paid for my land in Effurun and found a problem with the survey. That one check saved me from a very expensive mistake.",
    name: "Mrs. Blessing Oghenekaro",
    context: "Land purchase, Effurun",
  },
  {
    quote:
      "My company registration was done without me chasing anybody. They told me the cost and the timeline at the start and kept to both.",
    name: "Mr. Chinedu Okafor",
    context: "CAC registration, Warri",
  },
  {
    quote:
      "A tenant owed eight months rent and refused to leave. The firm handled the notices and the court process, and I got my property back.",
    name: "Alhaji Suleiman Bello",
    context: "Tenancy matter, Warri",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-navy-950 px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-2xl">
          <h2 className="mb-4 text-3xl font-semibold text-white md:text-4xl">
            What Our Clients Say
          </h2>
          <p className="text-lg leading-relaxed text-white/70">
            Words from clients across Warri and Delta State.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, index) => (
            <Reveal key={t.name} delay={index * 80} className="h-full">
              <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-8">
                <HugeiconsIcon
                  icon={QuoteUpIcon}
                  size={28}
                  className="mb-6 text-gold-500"
                />
                <p className="mb-8 flex-1 leading-relaxed text-white/85">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-white">{t.name}</p>
                    <p className="text-sm text-white/50">{t.context}</p>
                  </div>
                  <div className="flex shrink-0 gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <HugeiconsIcon
                        key={i}
                        icon={StarIcon}
                        size={14}
                        className="fill-current text-gold-500"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-xs text-white/50">
          Sample testimonials shown to demonstrate this website design.
        </p>
      </div>
    </section>
  );
}
