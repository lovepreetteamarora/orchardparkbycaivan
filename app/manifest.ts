import type { MetadataRoute } from "next";
import { PROJECT } from "@/lib/project";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: PROJECT.longName,
    short_name: PROJECT.name,
    description: PROJECT.summary,
    start_url: "/",
    display: "standalone",
    background_color: "#F8F9F4",
    theme_color: "#556D3E",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
