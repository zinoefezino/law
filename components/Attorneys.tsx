import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { Linkedin01Icon, Mail01Icon } from "@hugeicons/core-free-icons";

const ATTORNEYS = [
  {
    name: "Margaret Sterling",
    title: "Founding Partner",
    specialty: "Corporate & Business Law",
    image: "/lawyer1.jpg",
  },
  {
    name: "David Chen",
    title: "Senior Partner",
    specialty: "Personal Injury",
    image: "/lawyer2.jpg",
  },
  {
    name: "Amara Okafor",
    title: "Partner",
    specialty: "Family Law",
    image: "/lawyer3.jpg",
  },
  {
    name: "James Whitfield",
    title: "Associate Attorney",
    specialty: "Criminal Defense",
    image: "/lawyer4.jpg",
  },
];

export default function Attorneys() {
  return (
    <section className="py-20 md:py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14">
          <p className="text-gold-600 font-medium uppercase tracking-wide text-sm mb-3">
            Our Team
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold text-navy-900 mb-4">
            Meet Our Attorneys
          </h2>
          <p className="text-ink-muted text-lg leading-relaxed">
            A team of dedicated legal professionals committed to achieving the
            best possible outcome for every client.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {ATTORNEYS.map((attorney) => (
            <div key={attorney.name} className="group">
              <div className="relative aspect-3/4 rounded-2xl overflow-hidden mb-5">
                <Image
                  src={attorney.image}
                  alt={attorney.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  loading="lazy"
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-navy-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href="#"
                    aria-label={`${attorney.name} on LinkedIn`}
                    className="w-9 h-9 rounded-full bg-white flex items-center justify-center"
                  >
                    <HugeiconsIcon
                      icon={Linkedin01Icon}
                      size={16}
                      className="text-navy-900"
                    />
                  </a>

                  <a
                    href="#"
                    aria-label={`Email ${attorney.name}`}
                    className="w-9 h-9 rounded-full bg-white flex items-center justify-center"
                  >
                    <HugeiconsIcon
                      icon={Mail01Icon}
                      size={16}
                      className="text-navy-900"
                    />
                  </a>
                </div>
              </div>
              <h3 className="font-semibold text-navy-900 text-lg">
                {attorney.name}
              </h3>
              <p className="text-gold-600 text-sm font-medium mb-1">
                {attorney.title}
              </p>
              <p className="text-ink-muted text-sm">{attorney.specialty}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
