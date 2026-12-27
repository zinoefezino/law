/** Shared sample details for this concept site. */

export const WHATSAPP_NUMBER = "2349040355802";
export const PHONE_DISPLAY = "+234 904 035 5802";
export const PHONE_HREF = "tel:+2349040355802";

/** Sample office address shown on this concept site. */
export const OFFICE_ADDRESS =
  "14 Airport Road, Effurun, Warri, Delta State";

/** Sample consultation fee shown on this concept site. */
export const CONSULTATION_FEE = "₦25,000";

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
