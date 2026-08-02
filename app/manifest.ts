import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/**
 * PWA manifest — lets the site install to an iPhone/Android home screen and
 * launch standalone, without Safari's chrome.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — ${site.role}`,
    short_name: site.firstName,
    description: site.tagline,
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#04060e",
    theme_color: "#04060e",
    categories: ["personal", "social"],
    icons: [
      {
        src: "/p-icon.png",
        sizes: "any",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/p-icon.png",
        sizes: "any",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
