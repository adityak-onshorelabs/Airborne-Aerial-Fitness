import { SiWhatsapp } from "@icons-pack/react-simple-icons";
import { whatsappUrl } from "@/lib/site-config";

/**
 * Floating "Chat on WhatsApp" button, on every page. Rendered in the root
 * layout OUTSIDE the ScrollSmoother wrapper, because position:fixed breaks
 * inside its transformed #smooth-content.
 */
export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Airborne on WhatsApp"
      className="group fixed bottom-5 right-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(0,0,0,0.45)] ring-1 ring-black/10 transition-transform duration-300 ease-out-quint hover:scale-105 active:scale-95 sm:bottom-7 sm:right-7 sm:h-[3.75rem] sm:w-[3.75rem]"
    >
      <SiWhatsapp aria-hidden className="h-7 w-7" />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-ink px-3.5 py-1.5 text-[0.8rem] font-medium text-canvas opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:block">
        Chat on WhatsApp
      </span>
    </a>
  );
}
