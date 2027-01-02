import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import "./globals.css";

const anek = localFont({
  src: "../fonts/anek.woff2",
  weight: "100 800",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
  variable: "--font-anek",
});

export const metadata: Metadata = { metadataBase: new URL(site.url) };

export const viewport: Viewport = { themeColor: "#f5c2d0" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={anek.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
