"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";

const filmImages = [
  { name: "The Quiet Frame", slug: "the-quiet-frame", src: "https://framerusercontent.com/images/MAICvu30gzVRiLdmzlo78ldg.jpg?scale-down-to=2048&width=1600&height=2400" },
  { name: "After Midnight", slug: "after-midnight", src: "https://framerusercontent.com/images/5KEqwfMagg9nPHUyUiHwWd1PKY.jpg?scale-down-to=2048&width=1808&height=2400" },
  { name: "Fading Echoes", slug: "fading-echoes", src: "https://framerusercontent.com/images/xHCd0vDdCSDRAUvrDuToXj3rSw.jpg?scale-down-to=2048&width=2293&height=2389" },
  { name: "Still Movement", slug: "still-movement", src: "https://framerusercontent.com/images/f4zrOOu1mmGducZ3itAKZ11k.jpg?scale-down-to=2048&width=1808&height=2400" },
  { name: "Soft Grain", slug: "soft-grain", src: "https://framerusercontent.com/images/UbEbxo8GdPAgtCSocyXJ32VvWE.jpg?scale-down-to=2048&width=1770&height=2386" },
];

const ease = [0.25, 0.1, 0.25, 1] as const;

const filmStripSvg = "https://framerusercontent.com/images/FrQ6kVZK2AsYT8ETesuPcRYyA.svg?width=2972&height=465";
const filmCanister = "https://framerusercontent.com/images/H6HVLYknWbJwORYGkXqkOOlkSlk.webp?width=1536&height=2742";

export default function FilmSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const stripX = useTransform(scrollYProgress, [0, 0.4], ["-100%", "0%"]);

  return (
    <section ref={sectionRef} id="film" className="relative min-h-[200vh]">
      <div className="sticky top-0 min-h-screen flex items-center overflow-hidden">
        <div className="relative flex items-center w-full" style={{ paddingLeft: "clamp(40px, 8vw, 100px)" }}>
          <div className="relative z-10 flex-shrink-0" style={{ width: "clamp(100px, 15vw, 220px)" }}>
            <img src={filmCanister} alt="Film canister" className="w-full object-contain" style={{ aspectRatio: "0.56", maxHeight: "clamp(300px, 60vh, 600px)" }} />
          </div>

          <motion.div className="relative ml-[-2px] flex items-center" style={{ x: stripX, willChange: "transform" }}>
            <div className="relative" style={{ width: "clamp(400px, 80vw, 1200px)" }}>
              <img src={filmStripSvg} alt="Film strip" className="w-full object-contain" style={{ aspectRatio: "6.39" }} />

              <div className="absolute inset-0 flex items-center justify-start gap-4 px-[4%]">
                {filmImages.map((img, i) => (
                  <Link key={img.slug} href={`/work/${img.slug}`} className="relative block overflow-hidden flex-shrink-0 group" style={{ width: "clamp(100px, 18vw, 280px)", aspectRatio: "2/3" }}>
                    <motion.div className="w-full h-full" initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.15, duration: 0.6, ease }}>
                      <img src={img.src} alt={img.name} className="w-full h-full object-cover" />
                      <div className="absolute bottom-0 left-0 right-0 py-2 px-3" style={{ backdropFilter: "blur(10px)", background: "rgba(0,0,0,0.25)" }}>
                        <span className="font-display text-xs uppercase tracking-[0.05em]" style={{ color: "#f2f0e8" }}>{img.name}</span>
                      </div>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
