import { getWhatsAppUrl } from "../data/site";

export default function WhatsAppLink({ className, children, ariaLabel }) {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel || "Chat on WhatsApp"}
      className={className}
    >
      {children}
    </a>
  );
}
