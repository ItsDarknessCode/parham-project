/**
 * Single source of truth for every piece of content on the site.
 * Change a phone number / add a favourite here and it propagates to the
 * pages, the vCard, the QR code and the OG image at once.
 */

export const site = {
  name: "Parham Moradi",
  firstName: "Parham",
  lastName: "Moradi",
  role: "Barista",
  tagline: "Coffee, football and good company.",
  city: "Shahriyar",
  country: "Iran",
  /**
   * 24 Mordad 1387 in the Persian calendar = 14 August 2008 Gregorian.
   * (1387-05-24 → day 148 of the Persian year, which began 20 March 2008.)
   * Stored as Gregorian because every Date/Intl API below expects it.
   */
  birthday: "2008-08-14",
  birthdayPersian: "۲۴ مرداد ۱۳۸۷",
  // Used by metadata + OG tags. Override in Vercel with NEXT_PUBLIC_SITE_URL.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://parham-project.vercel.app",
} as const;

export type ContactChannel = {
  id: string;
  label: string;
  value: string;
  /** Where the card navigates. `null` = not a link (copy-only, e.g. phone). */
  href: string | null;
  /** Raw value handed to the clipboard / vCard. */
  raw: string;
  icon: "phone" | "telegram" | "instagram";
  /** Per-channel accent, used for the icon chip and press glow. */
  accent: string;
  /** Render the value in tabular mono. Numbers only — handles read badly. */
  mono?: boolean;
};

export const contacts: ContactChannel[] = [
  {
    id: "phone",
    label: "Phone",
    value: "+98 936 698 1815",
    href: "tel:+989366981815",
    raw: "+989366981815",
    icon: "phone",
    accent: "#60a5fa",
    mono: true,
  },
  {
    id: "telegram",
    label: "Telegram",
    value: "@parham_yakuza",
    href: "https://t.me/parham_yakuza",
    raw: "https://t.me/parham_yakuza",
    icon: "telegram",
    accent: "#38bdf8",
  },
  {
    id: "instagram",
    label: "Instagram",
    value: "@parham.yakuza",
    href: "https://www.instagram.com/parham.yakuza",
    raw: "https://www.instagram.com/parham.yakuza",
    icon: "instagram",
    accent: "#818cf8",
  },
];

export type Favourite = {
  name: string;
  category: string;
  src: string;
  /** Grid emphasis — `wide` spans two columns in the bento layout. */
  span?: "wide";
};

export const favourites: Favourite[] = [
  { name: "Esteghlal", category: "Football club", src: "/esteghlal.png", span: "wide" },
  { name: "Liverpool", category: "Football club", src: "/liverpol.png" },
  { name: "Nike", category: "Brand", src: "/nike.png" },
  { name: "Jordan", category: "Brand", src: "/Jordan.png" },
  { name: "Mercedes", category: "Cars", src: "/Benz.png" },
  { name: "Apple", category: "Tech", src: "/Apple_logo_white.svg.png" },
  { name: "PlayStation", category: "Gaming", src: "/PlayStation.png" },
  { name: "Amir Tataloo", category: "Music", src: "/Amir-tataloo.png" },
];

/** Logos cycled through the home-screen marquee. */
export const marqueeLogos = favourites.map((f) => ({ src: f.src, name: f.name }));

/**
 * RFC 6350 vCard. Lets a visitor save the contact straight into iOS Contacts
 * instead of copying three fields by hand.
 */
export function buildVCard(): string {
  const phone = contacts.find((c) => c.id === "phone")?.raw ?? "";
  const telegram = contacts.find((c) => c.id === "telegram")?.raw ?? "";
  const instagram = contacts.find((c) => c.id === "instagram")?.raw ?? "";

  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${site.lastName};${site.firstName};;;`,
    `FN:${site.name}`,
    `TITLE:${site.role}`,
    `BDAY:${site.birthday.replace(/-/g, "")}`,
    `TEL;TYPE=CELL:${phone}`,
    `ADR;TYPE=HOME:;;${site.city};;;;${site.country}`,
    `URL:${site.url}`,
    `X-SOCIALPROFILE;TYPE=telegram:${telegram}`,
    `X-SOCIALPROFILE;TYPE=instagram:${instagram}`,
    `NOTE:${site.tagline}`,
    "END:VCARD",
  ].join("\r\n");
}
