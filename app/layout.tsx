import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Jahangir Weds Rayyan | Walima Invitation";
const description = "Join Jahangir and Rayyan for their Walima celebration on Sunday, 27 December 2026, in Karachi.";
const siteUrl = process.env.SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
  ?? (process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`)
  ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Jahangir & Rayyan"
  },
  twitter: {
    card: "summary_large_image",
    title,
    description
  }
};

export const viewport: Viewport = {
  themeColor: "#11130f"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
