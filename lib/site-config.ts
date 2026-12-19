/**
 * SINGLE source of truth for every outbound URL and contact detail.
 * Placeholder values are clearly marked. Swap real links here only —
 * never scatter URLs across components (brief §14, §18).
 */

export const siteConfig = {
  name: "Airborne Aerial Fitness",
  shortName: "Airborne",
  domain: "https://airbornefitnessindia.com",
  description:
    "Mumbai's premium boutique fitness studio for aerial fitness, movement, strength, and confidence. Aerial, Pilates, yoga, functional and kids programs across Lower Parel and Mazgaon.",
  tagline: "Discover Fitness Against Gravity",

  // App download — every "Download the App" CTA routes to these.
  app: {
    // Live store listings.
    appStoreUrl:
      "https://apps.apple.com/in/app/airborne-aerial-fitness/id6761477217",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.airbornefitnessapp&pcampaignid=web_share",
    // On-site landing that shows both store buttons. Every "Download" CTA points
    // here (internal path), so users choose their platform.
    downloadUrl: "/download",
    // Absolute URL the QR encodes → the same /download landing. Must be absolute
    // for a phone camera to open it. Kept a literal string so
    // scripts/generate-qr.mjs can read it; after changing it, run `npm run qr`.
    qrUrl: "https://airbornefitnessindia.com/download",
  },

  // WhatsApp chat — the floating button and every "Chat on WhatsApp" CTA.
  whatsapp: {
    // Founder Zamina Ladiwala's number (+91 81082 82810), per the client.
    // Digits only, country code first, no "+" or spaces.
    number: "918108282810",
    // Pre-filled first message.
    message:
      "Hi Airborne! I'd like to know more about your classes, prices and timings.",
  },

  social: {
    instagram: "https://instagram.com/airborneaerialfitness",
    instagramHandle: "@airborneaerialfitness",
  },

  contact: {
    email: "airbornefitnessindia@gmail.com",
    // Main enquiry number (founder, Zamina). Studio WhatsApp numbers live on
    // each location below.
    phones: ["+91 81082 82810"],
  },

  // Where website form entries (call-back requests, course sign-ups) are sent.
  // Interim: the client's Gmail, until they confirm the final destination.
  // Delivery goes through FormSubmit (see lib/forms.ts); the very first entry
  // triggers a one-time "activate this form" email to this inbox.
  forms: {
    recipient: "airbornefitnessindia@gmail.com",
  },

  locations: {
    lowerParel: {
      name: "Lower Parel",
      address:
        "CD House, Ground Floor, Mathuradas Mill Compound, Unit No. 2, NM Joshi Marg, next to Antisocial Club, Lower Parel, Mumbai, Maharashtra 400013",
      landmark: "Next to Antisocial Club",
      // Studio WhatsApp number.
      phone: "+91 98331 61481",
      // PLACEHOLDER — replace with official Maps link from the app.
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Airborne+Aerial+Fitness+Lower+Parel+Mathuradas+Mill+Compound+Mumbai",
    },
    mazgaon: {
      name: "Mazgaon",
      address:
        "Airborne Aerial Fitness, 1st Floor, AF Business House, Nesbit Rd, Tadwadi, Mazgaon, Mumbai, Maharashtra 400010",
      landmark: "Above SBI Bank, next to Day 2 Day Chemist",
      // Studio WhatsApp number.
      phone: "+91 88281 01267",
      // PLACEHOLDER — replace with official Maps link from the app.
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Airborne+Aerial+Fitness+Mazgaon+Nesbit+Road+Mumbai",
    },
  },

  legal: {
    privacyUrl: "#privacy", // PLACEHOLDER — separate legal page later
    termsUrl: "#terms", // PLACEHOLDER
  },
} as const;

export type SiteConfig = typeof siteConfig;

/** wa.me deep link with the default (or a custom) pre-filled message. */
export function whatsappUrl(message: string = siteConfig.whatsapp.message) {
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

/** WhatsApp chat link for a specific number, e.g. a studio's "+91 98331 61481". */
export function waHref(phone: string, message: string = siteConfig.whatsapp.message) {
  return `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

/** "+91 98331 61481" → "tel:+919833161481". */
export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

// Primary nav — dedicated route per page (multi-page site).
export const navLinks = [
  { label: "Aerial", href: "/aerial" },
  { label: "Classes", href: "/classes" },
  { label: "Kids", href: "/kids" },
  { label: "Studios", href: "/studios" },
  { label: "Why Airborne", href: "/why" },
  { label: "Train with Airborne", href: "/train" },
  { label: "FAQ", href: "/faq" },
] as const;
