import Image from "next/image";
import Reveal from "./Reveal";

/* Sample team shown on this concept site. */
const ATTORNEYS = [
  {
    name: "Barr. Ngozi Eze",
    title: "Managing Partner",
    specialty: "Land and Property",
    image: "/lawyer1.jpg",
    width: 800,
    height: 1067,
  },
  {
    name: "Barr. Tega Ovwigho",
    title: "Partner",
    specialty: "Company Registration and Contracts",
    image: "/lawyer2.jpg",
    width: 800,
    height: 1067,
  },
  {
    name: "Barr. Ibrahim Musa",
    title: "Senior Associate",
    specialty: "Debt Recovery",
    image: "/lawyer4.jpg",
    width: 800,
    height: 1067,
  },
  {
    name: "Barr. Segun Adeyemi",
    title: "Associate",
    specialty: "Family Law and Tenancy Matters",
    image: "/lawyer3.jpg",
    width: 800,
    height: 1067,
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

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {ATTORNEYS.map((attorney, index) => (
            <Reveal key={attorney.name} delay={index * 80}>
              <div className="group">
                <div className="relative mb-5 aspect-[3/4] overflow-hidden rounded-2xl">
                  <Image
                    src={attorney.image}
                    alt={attorney.name}
                    width={attorney.width}
                    height={attorney.height}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    quality={65}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
                  />
                </div>
                <h3 className="text-lg font-semibold text-navy-900">
                  {attorney.name}
                </h3>
                <p className="mb-1 text-sm font-medium text-gold-600">
                  {attorney.title}
                </p>
                <p className="text-sm text-ink-muted">{attorney.specialty}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
