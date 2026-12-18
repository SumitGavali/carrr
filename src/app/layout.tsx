import type { Metadata } from "next";
import { config } from "../../config";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(config.websiteUrl),
  title: {
    default: config.businessName,
    template: `%s | ${config.businessName}`,
  },
  description: config.tagline,
  openGraph: {
    type: "website",
    title: config.businessName,
    description: config.tagline,
    url: config.websiteUrl,
    siteName: config.businessName,
    images: [{ url: config.heroImage, width: 2400, height: 1600, alt: config.heroImageAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: config.businessName,
    description: config.tagline,
    images: [config.heroImage],
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
