import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — Software development in Ghana`,
    short_name: site.shortName,
    description: site.shortDescription,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#070B1F",
    theme_color: "#070B1F",
    lang: "en-GH",
    categories: ["business", "developer", "productivity"],
    icons: [
      {
        src: "/favicon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/favicon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/favicon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
