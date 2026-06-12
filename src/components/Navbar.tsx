"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50" style={{ background: "transparent" }}>
      <div className="flex items-center justify-between px-6 h-[90px] max-w-[1200px] mx-auto">
        <div className="font-display text-sm uppercase tracking-[0.05em]" style={{ background: "#f2f0e8", padding: "4px 8px" }}>
          <Link href="./" className="text-black no-underline">HOME</Link>
        </div>
        <div className="flex items-center gap-8 font-display text-sm uppercase tracking-[0.05em]" style={{ background: "#f2f0e8", padding: "4px 8px" }}>
          <Link href="./about" className="text-black no-underline">ABOUT</Link>
          <Link href="./work" className="text-black no-underline">WORK</Link>
          <Link href="./work-v2" className="text-black no-underline">WORK V2</Link>
          <Link href="./contact" className="text-black no-underline">CONTACT</Link>
        </div>
      </div>
    </nav>
  );
}
