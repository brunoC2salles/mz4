import type { MetadataRoute } from "next";
import { copy } from "@/content/pt";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: copy.brand,
    short_name: "MZ4",
    description: copy.home.seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#080605",
    theme_color: "#080605",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
