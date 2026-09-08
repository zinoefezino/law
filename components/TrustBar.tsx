import { HugeiconsIcon } from "@hugeicons/react";
import {
  Award01Icon,
  UserGroupIcon,
  ScaleIcon,
  Clock01Icon,
} from "@hugeicons/core-free-icons";

const STATS = [
  { icon: Clock01Icon, value: "25+", label: "Years of Experience" },
  { icon: ScaleIcon, value: "1,200+", label: "Cases Won" },
  { icon: UserGroupIcon, value: "5,000+", label: "Clients Represented" },
  { icon: Award01Icon, value: "98%", label: "Client Satisfaction" },
];

export default function TrustBar() {
  return (
    <div className="relative z-20 -mt-14 md:-mt-16 px-6">
      <div className="max-w-5xl mx-auto bg-white rounded-xl  border border-black/5 grid grid-cols-2 md:grid-cols-4 divide-x divide-black/5">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center text-center gap-1 px-3 py-5"
          >
            <div className="w-8 h-8 rounded-full bg-navy-900/5 flex items-center justify-center mb-1">
              <HugeiconsIcon
                icon={stat.icon}
                size={16}
                className="text-gold-500"
              />
            </div>
            <span className="text-xl md:text-2xl font-semibold text-navy-900">
              {stat.value}
            </span>
            <span className="text-xs text-ink-muted">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
