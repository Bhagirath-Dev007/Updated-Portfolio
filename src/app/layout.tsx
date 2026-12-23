import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { site } from "@/content/site";
import "./globals.css";
const { title, description, url } = site;
export const metadata: Metadata = {
  title,
  description,
  ...(url && { metadataBase: url, alternates: { canonical: url } }),
  openGraph: {
    title,
    description,
    type: "website",
    url,
    images: ["/avatar.webp"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/avatar.webp"],
    title,
    description,
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    // Extensions can annotate both document elements before React hydrates.
    <html lang="en" className={GeistSans.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
