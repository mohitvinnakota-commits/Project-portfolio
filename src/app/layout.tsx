import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Home - Framer Retro Template",
  description: "Portfolio of a multidisciplinary designer focused on strategy-driven branding, digital experiences, and thoughtful visual storytelling.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${oswald.variable}`}>
      <body className="font-inter text-black">
        <div className="paper-grain" />
        <div className="film-noise" />
        <div className="paper-fibers" />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
