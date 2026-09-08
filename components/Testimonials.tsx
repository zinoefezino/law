import { HugeiconsIcon } from "@hugeicons/react";
import { QuoteUpIcon, StarIcon } from "@hugeicons/core-free-icons";

const TESTIMONIALS = [
  {
    quote:
      "Sterling & Associates handled my case with such care and professionalism. They kept me informed every step of the way and fought hard for the outcome I deserved.",
    name: "Rebecca Turner",
    context: "Personal Injury Client",
  },
  {
    quote:
      "I was overwhelmed going through my divorce, but Amara made the process feel manageable. Her guidance made all the difference for me and my kids.",
    name: "Michael Ade",
    context: "Family Law Client",
  },
  {
    quote:
      "Professional, responsive, and thorough. They helped structure our company's contracts in a way that protected us long-term. Highly recommend.",
    name: "Priya Nair",
    context: "Corporate Client",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 md:py-28 px-6 bg-navy-950">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14">
          <p className="text-gold-400 font-medium uppercase tracking-wide text-sm mb-3">
            Client Testimonials
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold text-white mb-4">
            What Our Clients Say
          </h2>
          <p className="text-white/70 text-lg leading-relaxed">
            We measure our success by the outcomes and peace of mind we bring to
            the people we represent.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="bg-white/4 border border-white/10 rounded-2xl p-8 flex flex-col"
            >
              <HugeiconsIcon
                icon={QuoteUpIcon}
                size={28}
                className="text-gold-500 mb-6"
              />
              <p className="text-white/85 leading-relaxed mb-8 flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-semibold">{t.name}</p>
                  <p className="text-white/50 text-sm">{t.context}</p>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <HugeiconsIcon
                      key={i}
                      icon={StarIcon}
                      size={14}
                      className="text-gold-500 fill-current"
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
