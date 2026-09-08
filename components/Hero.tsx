import Link from "next/link";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full flex items-center overflow-visible">
      <Image
        src="/hero4.jpg"
        alt="Sterling & Associates office"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-r from-navy-950/90 via-navy-950/70 to-navy-950/30" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-xl">
          <p className="text-gold-400 font-medium tracking-wide uppercase text-sm mb-4">
            Trusted Legal Counsel Since 1998
          </p>
          <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight mb-6">
            Dedicated Advocates for Your Rights
          </h1>
          <p className="text-white/80 text-lg mb-8 leading-relaxed">
            Our attorneys bring decades of experience to every case, delivering
            personalized representation and results you can rely on.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="flex items-center gap-2 bg-gold-500 text-navy-950 px-7 py-3.5 rounded-full font-medium hover:bg-gold-400 transition-colors"
            >
              Free Consultation
              <HugeiconsIcon icon={ArrowRight02Icon} size={18} />
            </Link>
            <Link
              href="/practice-areas"
              className="flex items-center gap-2 border border-white/30 text-white px-7 py-3.5 rounded-full font-medium hover:bg-white/10 transition-colors"
            >
              Our Practice Areas
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
