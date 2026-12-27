import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import Reveal from "./Reveal";
import { CONSULTATION_FEE, PHONE_DISPLAY, PHONE_HREF } from "./site";

/*
 * Second section: a split consultation panel, deliberately unlike the
 * other samples (no centred stats strip, no tick checklist, no
 * overlapping icon card). Left is a quiet library photograph, right is
 * how a first consultation runs, set as numbered editorial rows. Only
 * the image is animated (Reveal + slow hover scale); text stays still.
 * The sample figures that used to sit here now live in About as prose.
 */
const STEPS = [
  {
    title: "Tell us the matter",
    description:
      "Send the short form below on WhatsApp. A few lines is enough; please keep sensitive documents for the meeting itself.",
  },
  {
    title: "Meet your attorney",
    description:
      "Forty-five minutes at our Warri office or on a call, with the attorney who would handle your matter, not a call centre.",
  },
  {
    title: "Leave knowing your options",
    description:
      "You get the likely outcome, the timeline and the fee in plain language before you decide whether to go ahead.",
  },
];

export default function TrustBar() {
  return (
    <section className="px-6 py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-5">
          <div className="group relative aspect-[16/10] h-full overflow-hidden rounded-2xl lg:aspect-auto lg:min-h-[540px]">
            <Image
              src="/hero3.jpg"
              alt="Law library shelves and busts"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              quality={65}
              loading="lazy"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-navy-950/70 to-transparent p-6 pt-16">
              <p className="text-sm font-medium text-white">
                Sample consultation {CONSULTATION_FEE} · 45 minutes
              </p>
              <p className="text-sm text-white/70">
                In person in Warri, or on a call from anywhere in Delta
                State.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col justify-center lg:col-span-7">
          <div className="mb-5 flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-10 bg-gold-500" />
            <span className="text-sm font-semibold tracking-wide text-gold-600 uppercase">
              First consultation
            </span>
          </div>
          <h2 className="mb-4 max-w-xl text-3xl font-semibold text-navy-900 md:text-4xl">
            Most matters start with one clear conversation
          </h2>
          <p className="mb-10 max-w-xl text-lg leading-relaxed text-ink-muted">
            Land documents, a company to register, rent owed, a family
            matter. You do not need to know the legal name for it. Bring
            what you have and we will tell you where you stand.
          </p>

          <ol className="border-t border-black/10">
            {STEPS.map((step, index) => (
              <li
                key={step.title}
                className="grid grid-cols-[3rem_1fr] gap-2 border-b border-black/10 py-5 sm:grid-cols-[4rem_1fr]"
              >
                <span className="font-serif text-xl text-gold-600">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="mb-1 text-lg font-semibold text-navy-900">
                    {step.title}
                  </h3>
                  <p className="leading-relaxed text-ink-muted">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href="#contact"
              className="flex items-center gap-2 rounded-full border border-navy-900 bg-navy-900 px-7 py-3.5 font-medium text-white transition-colors hover:border-navy-800 hover:bg-navy-800"
            >
              Book a Consultation
              <HugeiconsIcon icon={ArrowRight02Icon} size={18} />
            </a>
            <a
              href={PHONE_HREF}
              className="font-medium text-navy-900 underline decoration-gold-500 decoration-2 underline-offset-4 hover:text-gold-600"
            >
              Or call {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
