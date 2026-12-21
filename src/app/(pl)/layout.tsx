import type { Metadata, Viewport } from "next";
import { RootDocument } from "@/components/RootDocument";
import { rootMetadata } from "@/lib/seo";

export const metadata: Metadata = rootMetadata;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="pl">{children}</RootDocument>;
}
