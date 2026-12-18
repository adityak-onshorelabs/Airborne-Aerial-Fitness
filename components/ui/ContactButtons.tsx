import { SiWhatsapp } from "@icons-pack/react-simple-icons";
import { Cta } from "@/components/ui/primitives";
import { siteConfig, whatsappUrl } from "@/lib/site-config";

/**
 * The pair of actions that replaces every price / timing on the site:
 * "Download the App" and "Chat on WhatsApp".
 */
export function ContactButtons({
  tone = "light",
  message,
  className = "",
}: {
  /** light = on paper/canvas backgrounds, dark = on ink/teal-dark backgrounds. */
  tone?: "light" | "dark";
  /** Optional custom pre-filled WhatsApp message. */
  message?: string;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <Cta href={siteConfig.app.downloadUrl} variant="primary">
        Download the App
      </Cta>
      <WhatsAppButton tone={tone} message={message} />
    </div>
  );
}

export function WhatsAppButton({
  tone = "light",
  message,
  label = "Chat on WhatsApp",
}: {
  tone?: "light" | "dark";
  message?: string;
  label?: string;
}) {
  const ring =
    tone === "dark"
      ? "text-white ring-white/30 hover:bg-white hover:text-[#04201f]"
      : "text-ink ring-line hover:bg-ink hover:text-canvas";
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-[3rem] items-center justify-center gap-2.5 rounded-pill px-6 py-3 text-[0.94rem] font-medium ring-1 ring-inset transition-colors duration-300 ease-out-quint active:scale-[0.98] ${ring}`}
    >
      <SiWhatsapp aria-hidden className="h-[1.1rem] w-[1.1rem] text-[#25D366]" />
      {label}
    </a>
  );
}
