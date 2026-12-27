import Image from "next/image";
import Reveal from "./Reveal";

/*
 * Sample team shown on this concept site. Horizontal profiles (small
 * portrait beside the words) instead of the four-column portrait grid
 * the other samples use, so the faces sit quieter and the small
 * delivered image sizes stay tiny. Only the portraits are animated.
 */
const ATTORNEYS = [
  {
    name: "Barr. Ngozi Eze",
    title: "Managing Partner",
    specialty: "Land and Property",
    bio: "Checks title documents before clients pay, and perfects title after they do.",
    image: "/lawyer1.jpg",
    objectPosition: "50% 20%",
  },
  {
    name: "Barr. Tega Ovwigho",
    title: "Partner",
    specialty: "Company Registration and Contracts",
    bio: "Registers companies with the CAC and drafts the agreements behind them.",
    image: "/lawyer2.jpg",
    objectPosition: "68% 20%",
  },
  {
    name: "Barr. Ibrahim Musa",
    title: "Senior Associate",
    specialty: "Debt Recovery",
    bio: "Starts with a demand letter and negotiation; goes to court when that fails.",
    image: "/lawyer4.jpg",
    objectPosition: "50% 15%",
  },
  {
    name: "Barr. Segun Adeyemi",
    title: "Associate",
    specialty: "Family Law and Tenancy Matters",
    bio: "Handles custody, maintenance and tenancy disputes with a steady hand.",
    image: "/lawyer3.jpg",
    objectPosition: "68% 25%",
  },
];

export default function Attorneys() {
  return (
    <section id="attorneys" className="scroll-mt-24 px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-2xl">
          <h2 className="mb-4 text-3xl font-semibold text-navy-900 md:text-4xl">
            Meet Our Attorneys
          </h2>
          <p className="text-lg leading-relaxed text-ink-muted">
            Four attorneys covering the matters our clients bring most.
            Sample team shown for illustration.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-14 gap-y-10 lg:grid-cols-2">
          {ATTORNEYS.map((attorney, index) => (
            <div
              key={attorney.name}
              className="group flex items-start gap-5 border-t border-black/10 pt-8 sm:gap-7"
            >
              <Reveal delay={index * 80} className="shrink-0">
                <div className="relative aspect-[3/4] w-24 overflow-hidden rounded-xl sm:w-32">
                  <Image
                    src={attorney.image}
                    alt={attorney.name}
                    fill
                    sizes="(max-width: 640px) 96px, 128px"
                    quality={65}
                    loading="lazy"
                    style={{ objectPosition: attorney.objectPosition }}
                    className="object-cover grayscale transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:grayscale-0"
                  />
                </div>
              </Reveal>
              <div className="min-w-0 pt-1">
                <h3 className="text-xl font-semibold text-navy-900">
                  {attorney.name}
                </h3>
                <p className="mt-1 text-sm font-semibold tracking-wide text-gold-600 uppercase">
                  {attorney.title}
                </p>
                <p className="mt-2 font-medium text-ink">
                  {attorney.specialty}
                </p>
                <p className="mt-1 leading-relaxed text-ink-muted">
                  {attorney.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
