import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";
import { siteUrl } from "./content";
import "./globals.css";

const roboto = Roboto({ variable: "--font-roboto", subsets: ["latin"] });

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

const title = "Muhammad Khan — Software Engineer";
const description = "Software engineer in Toronto building backend services and AI features. Projects, experience and contact.";

// Every host (muhammadk.dev, branch previews on workers.dev) points search engines and share cards at the production domain.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Muhammad Khan",
    type: "website",
    images: [{ url: "/og-v4.png", width: 1200, height: 630, alt: "Muhammad Khan, Software Engineer" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-v4.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={roboto.variable}>{children}</body>
    </html>
  );
}
