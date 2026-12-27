import { HugeiconsIcon } from "@hugeicons/react";
import {
  Building06Icon,
  Home01Icon,
  ScaleIcon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";
import Reveal from "./Reveal";

/* Believable sample figures for a small firm, labelled as sample. */
const STATS = [
  { icon: ScaleIcon, value: "150+", label: "Client matters handled" },
  { icon: Building06Icon, value: "80+", label: "CAC registrations done" },
  { icon: Home01Icon, value: "60+", label: "Property transactions" },
  { icon: UserGroupIcon, value: "4", label: "Attorneys on the team" },
];

export default function TrustBar() {
  return (
    <div className="relative z-20 -mt-14 px-6 md:-mt-16">
      <Reveal className="mx-auto max-w-5xl">
        <div className="grid grid-cols-2 divide-x divide-black/5 rounded-xl border border-black/5 bg-white shadow-sm md:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-1 px-3 py-5 text-center"
            >
              <div className="mb-1 flex h-8 w-8 items-center justify-center rounded-full bg-navy-900/5">
                <HugeiconsIcon
                  icon={stat.icon}
                  size={16}
                  className="text-gold-600"
                />
              </div>
              <span className="text-xl font-semibold text-navy-900 md:text-2xl">
                {stat.value}
              </span>
              <span className="text-xs text-ink-muted">{stat.label}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-center text-xs text-ink-muted">
          Sample figures shown for illustration.
        </p>
      </Reveal>
    </div>
  );
}
