import { FaWhatsapp } from "react-icons/fa";
import WhatsAppLink from "./WhatsAppLink";

export default function WhatsAppFloat() {
  return (
    <WhatsAppLink className="wa-float" ariaLabel="Chat on WhatsApp">
      <FaWhatsapp size={28} aria-hidden="true" />
    </WhatsAppLink>
  );
}
