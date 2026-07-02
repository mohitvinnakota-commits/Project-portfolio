"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(227,227,215,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(0,0,0,0.06)" : "none",
      }}
    >
      <div className="flex items-center justify-between px-6 h-[72px] max-w-[1200px] mx-auto">
        <Link href="./" className="font-display text-sm uppercase tracking-[0.08em] text-black no-underline hover:opacity-60 transition-opacity">
          HOME
        </Link>
        <div className="flex items-center gap-8">
          {["ABOUT", "WORK", "WORK V2", "CONTACT"].map((item) => (
            <Link
              key={item}
              href={`./${item === "WORK V2" ? "work-v2" : item.toLowerCase()}`}
              className="font-display text-sm uppercase tracking-[0.08em] text-black no-underline hover:opacity-60 transition-opacity"
            >
              {item}
            </Link>
          ))}
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener"
            className="font-inter text-xs font-bold uppercase tracking-[0.12em] text-white no-underline px-5 py-2.5 rounded-full transition-all duration-300 hover:opacity-80"
            style={{ background: "#000" }}
          >
            INSTAGRAM
          </a>
        </div>
      </div>
    </nav>
  );
}
