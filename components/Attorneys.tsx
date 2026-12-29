import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import Reveal from "./Reveal";

/*
 * Large editorial profiles
 * that alternate sides, testimonial style: a full-height portrait
 * beside the attorney's name set large, their role and specialty,
 * and a short line on how they work. Portraits are stock photographs
 * shown for illustration. Only the photographs are animated.
 */
const ATTORNEYS = [
  {
    name: "Barr. Ngozi Eze",
    title: "Managing Partner",
    specialty: "Land and Property",
    bio: "Checks title documents before clients pay, and perfects title after they do.",
    image: "https://images.pexels.com/photos/4427629/pexels-photo-4427629.jpeg?auto=compress&cs=tinysrgb&w=1200",
    objectPosition: "65% 20%",
  },
  {
    name: "Barr. Tega Ovwigho",
    title: "Partner",
    specialty: "Company Registration and Contracts",
    bio: "Registers companies with the CAC and drafts the agreements behind them.",
    image: "https://images.pexels.com/photos/7841828/pexels-photo-7841828.jpeg?auto=compress&cs=tinysrgb&w=1200",
    objectPosition: "50% 20%",
  },
  {
    name: "Barr. Ibrahim Musa",
    title: "Senior Associate",
    specialty: "Debt Recovery",
    bio: "Starts with a demand letter and negotiation; goes to court when that fails.",
    image: "https://images.pexels.com/photos/7841443/pexels-photo-7841443.jpeg?auto=compress&cs=tinysrgb&w=1200",
    objectPosition: "65% 25%",
  },
  {
    name: "Barr. Segun Adeyemi",
    title: "Associate",
    specialty: "Family Law and Tenancy Matters",
    bio: "Handles custody, maintenance and tenancy disputes with a steady hand.",
    image: "https://images.pexels.com/photos/5060816/pexels-photo-5060816.jpeg?auto=compress&cs=tinysrgb&w=1200",
    objectPosition: "50% 20%",
  },
];

export default function Attorneys() {
  return (
    <section id="attorneys" className="scroll-mt-24 px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 max-w-2xl md:mb-20">
          <h2 className="mb-4 text-3xl font-semibold text-navy-900 md:text-4xl">
            Meet Our Attorneys
          </h2>
          <p className="text-lg leading-relaxed text-ink-muted">
            Four attorneys covering the matters our clients bring most.
          </p>
        </div>

        <div className="space-y-20 md:space-y-28">
          {ATTORNEYS.map((attorney, index) => {
            const flipped = index % 2 === 1;
            return (
              <article
                key={attorney.name}
                className="grid grid-cols-1 items-center gap-8 md:gap-12 lg:grid-cols-12 lg:gap-16"
              >
                <Reveal
                  className={`lg:col-span-6 ${flipped ? "lg:order-2" : ""}`}
                >
                  <div className="group relative aspect-[4/5] overflow-hidden rounded-3xl">
                    <Image
                      src={attorney.image}
                      alt={attorney.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      quality={70}
                      loading="lazy"
                      style={{ objectPosition: attorney.objectPosition }}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </Reveal>

                <div
                  className={`lg:col-span-5 ${
                    flipped ? "lg:order-1 lg:col-start-2" : "lg:col-start-8"
                  }`}
                >
                  <h3 className="text-3xl leading-tight font-semibold text-navy-900 md:text-4xl">
                    {attorney.name}
                  </h3>
                  <p className="mt-4 font-semibold text-gold-600">
                    {attorney.title}
                    <span aria-hidden="true" className="mx-2 text-ink-muted/50">
                      ·
                    </span>
                    <span className="font-medium text-ink">
                      {attorney.specialty}
                    </span>
                  </p>
                  <p className="mt-6 font-serif text-2xl leading-snug text-ink-muted">
                    &ldquo;{attorney.bio}&rdquo;
                  </p>
                  <a
                    href="#contact"
                    aria-label={`Book a consultation about ${attorney.specialty}`}
                    className="group mt-8 inline-flex items-center gap-2.5 rounded-full border border-navy-900/20 bg-transparent px-6 py-3 font-medium text-navy-900 transition-colors hover:border-navy-900 hover:bg-navy-900 hover:text-white"
                  >
                    Book a Consultation
                    <HugeiconsIcon
                      icon={ArrowRight02Icon}
                      size={17}
                      className="text-gold-600 transition-transform group-hover:translate-x-0.5 group-hover:text-gold-400"
                    />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
