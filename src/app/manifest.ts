import type { MetadataRoute } from "next";

/** Manifest PWA z paczki klienta (site.webmanifest, 3.12.2026) – ikony w public/icons/. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Indoor Play Concept",
    short_name: "IPC",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    theme_color: "#ffffff",
    background_color: "#ffffff",
    display: "standalone",
  };
}
