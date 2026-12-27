import { HugeiconsIcon } from "@hugeicons/react";
import { WhatsappIcon } from "@hugeicons/core-free-icons";
import { whatsappLink } from "./site";

/**
 * Sticky WhatsApp button. Icon only, no text label; the accessible
 * name comes from aria-label.
 */
export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink(
        "Hello Sterling & Associates, I would like to book a consultation.",
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Sterling & Associates on WhatsApp"
      className="fixed right-5 bottom-5 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-[#25d366] bg-[#25d366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105"
    >
      <HugeiconsIcon icon={WhatsappIcon} size={28} />
    </a>
  );
}
