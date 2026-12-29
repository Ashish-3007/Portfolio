import type { Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { showUnfinished } from "@/lib/site";
import "./globals.css";

const jost = localFont({ src: "../fonts/jost.woff2", weight: "100 900", variable: "--font-jost" });

export const viewport: Viewport = { themeColor: "#141a10" };

export default function RootLayout({ children }: { children: ReactNode }) {
  const className = showUnfinished ? jost.variable : `${jost.variable} launch`;
  return (
    <html lang="en" className={className} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <div className="backdrop" />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
