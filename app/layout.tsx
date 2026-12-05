import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Walima Invitation | Muhammad Jahangir Khan",
  description: "An invitation to celebrate a beautiful new beginning. Sunday, 27 December 2026, Karachi.",
  openGraph: {
    title: "Walima Invitation — Muhammad Jahangir Khan",
    description: "An evening of blessings, family and togetherness.",
    type: "website"
  }
};

export const viewport: Viewport = {
  themeColor: "#11130f"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
