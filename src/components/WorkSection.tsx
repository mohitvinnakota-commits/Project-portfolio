"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function WorkSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".work-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 100, scale: 1.1 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.2,
            ease: "power4.out",
            scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" },
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24" style={{ background: "#f2f0ea", padding: "100px 24px" }}>
      <div className="max-w-none">
        <div className="flex gap-6 mb-8">
          <div className="work-reveal flex-[2]">
            <div style={{ aspectRatio: "2/3", border: "2px solid #111", background: "#e3e3d7" }}>
              <img
                src="https://framerusercontent.com/images/MAICvu30gzVRiLdmzlo78ldg.jpg?scale-down-to=2048&width=1600&height=2400"
                alt="The Quiet Frame"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="font-display text-black text-lg mt-3 uppercase tracking-[0.02em]">The Quiet Frame</p>
            <span className="font-inter text-black text-xs font-bold uppercase tracking-wider opacity-60">Creative Direction</span>
          </div>
          <div className="work-reveal flex-[1.33]">
            <div style={{ aspectRatio: "2/3", border: "2px solid #111", background: "#e3e3d7" }}>
              <img
                src="https://framerusercontent.com/images/5KEqwfMagg9nPHUyUiHwWd1PKY.jpg?scale-down-to=2048&width=1808&height=2400"
                alt="After Midnight"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="font-display text-black text-lg mt-3 uppercase tracking-[0.02em]">After Midnight</p>
            <span className="font-inter text-black text-xs font-bold uppercase tracking-wider opacity-60">Creative Direction</span>
          </div>
        </div>
      </div>
    </section>
  );
}
