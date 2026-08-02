import type { Metadata, Viewport } from "next";
import { Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { Backdrop } from "@/components/backdrop";
import { Providers } from "@/components/providers";
import { site } from "@/lib/site";
import "./globals.css";

/*
 * Three faces, three jobs — self-hosted by next/font at build time, so there
 * is no runtime request to Google, no FOIT, and no layout shift.
 *
 *   Outfit          geometric display — names and headings carry the character
 *   Plus Jakarta    humanist body — warmer and rounder than Inter
 *   JetBrains Mono  numerals only — clock, countdown, phone number
 */
const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-jb",
  display: "swap",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description: `${site.name}, ${site.role.toLowerCase()} from ${site.city}. ${site.tagline} Find every way to reach me in one place.`,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  keywords: [site.name, "Parham", "Moradi", "barista", site.city, "contact", "links"],
  openGraph: {
    type: "profile",
    title: `${site.name} — ${site.role}`,
    description: site.tagline,
    url: site.url,
    siteName: site.name,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: site.tagline,
  },
  // Makes "Add to Home Screen" on iPhone open fullscreen with no Safari chrome.
  appleWebApp: {
    capable: true,
    title: site.firstName,
    statusBarStyle: "black-translucent",
  },
  formatDetection: { telephone: false },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Never cap below 5 — restricting zoom is an accessibility failure.
  maximumScale: 5,
  userScalable: true,
  // Required for env(safe-area-inset-*) to report real values on iPhone.
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
    { color: "#000000" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="antialiased">
        {/* Keyboard users can jump straight past the decorative header. */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-200 focus:rounded-pill focus:bg-brand-600 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>

        <Backdrop />

        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
