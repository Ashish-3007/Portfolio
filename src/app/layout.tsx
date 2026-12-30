import type { Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import Header from "@/components/Header";
import "./globals.css";

const jost = localFont({ src: "../fonts/jost.woff2", weight: "100 900", variable: "--font-jost" });

export const viewport: Viewport = { themeColor: "#141a10" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={jost.variable} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <div className="backdrop" />
        <Header />
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
