"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const filmImages = [
  {
    name: "The Quiet Frame",
    src: "https://framerusercontent.com/images/MAICvu30gzVRiLdmzlo78ldg.jpg?scale-down-to=2048&width=1600&height=2400",
  },
  {
    name: "After Midnight",
    src: "https://framerusercontent.com/images/5KEqwfMagg9nPHUyUiHwWd1PKY.jpg?scale-down-to=2048&width=1808&height=2400",
  },
  {
    name: "Fading Echoes",
    src: "https://framerusercontent.com/images/xHCd0vDdCSDRAUvrDuToXj3rSw.jpg?scale-down-to=2048&width=2293&height=2389",
  },
  {
    name: "Still Movement",
    src: "https://framerusercontent.com/images/f4zrOOu1mmGducZ3itAKZ11k.jpg?scale-down-to=2048&width=1808&height=2400",
  },
  {
    name: "Soft Grain",
    src: "https://framerusercontent.com/images/UbEbxo8GdPAgtCSocyXJ32VvWE.jpg?scale-down-to=2048&width=1770&height=2386",
  },
];

export default function KodakFilm() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const framesRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: "+=300%",
          pin: true,
          scrub: 1,
        });

        gsap.fromTo(
          stripRef.current,
          { width: 0 },
          {
            width: "min(3000px, 200vw)",
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "+=200%",
              scrub: 1,
            },
          }
        );

        gsap.utils.toArray<HTMLElement>(".film-frame").forEach((el, i) => {
          gsap.fromTo(
            el,
            { opacity: 0, scale: 0.6 },
            {
              opacity: 1,
              scale: 1,
              duration: 0.8,
              delay: i * 0.2,
              ease: "power4.out",
              scrollTrigger: {
                trigger: stripRef.current,
                start: "left+=200 left",
                end: "+=600",
                scrub: 1,
              },
            }
          );
        });
      });

      mm.add("(max-width: 767px)", () => {
        gsap.set(stripRef.current, { width: "100%", flexDirection: "column", gap: 16 });
        gsap.set(framesRef.current, { opacity: 1, scale: 1 });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden" style={{ background: "#f2f0ea", minHeight: "500vh" }}>
      <div className="sticky top-0 min-h-screen flex items-center" style={{ padding: "0 24px" }}>
        <div className="flex items-center gap-0 w-full">
          <div
            className="flex-shrink-0 relative z-10"
            style={{
              width: 220,
              height: 400,
              background: "linear-gradient(180deg, #f5c842 0%, #d4a520 100%)",
              borderRadius: "12px 12px 20px 20px",
              boxShadow: "4px 8px 30px rgba(0,0,0,0.15)",
            }}
          >
            <div
              style={{
                width: "100%",
                height: 40,
                background: "#222",
                borderRadius: "10px 10px 0 0",
              }}
            />
          </div>

          <div
            ref={stripRef}
            className="flex items-center gap-4 overflow-hidden"
            style={{
              height: 300,
              background: "linear-gradient(180deg, #2a2a2a 0%, #1a1a1a 100%)",
              border: "2px solid rgba(255,255,255,0.15)",
              borderRadius: "0 8px 8px 0",
              boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
              padding: "0 16px",
              overflow: "hidden",
              whiteSpace: "nowrap",
              width: 0,
            }}
          >
            <div className="flex gap-8 items-center h-full" style={{ minWidth: "max-content", padding: "20px 0" }}>
              <div className="flex flex-col gap-2 items-center justify-center h-full">
                <div className="flex gap-4">
                  {Array.from({ length: 20 }).map((_, i) => (
                    <div key={i} className="film-hole" />
                  ))}
                </div>
              </div>

              {filmImages.map((img, i) => (
                <div
                  key={i}
                  ref={(el) => { if (el) framesRef.current[i] = el; }}
                  className="film-frame flex-shrink-0 relative group cursor-pointer"
                  style={{ width: 300, height: 220 }}
                >
                  <img
                    src={img.src}
                    alt={img.name}
                    className="w-full h-full object-cover rounded"
                  />
                  <div
                    className="absolute bottom-0 left-0 right-0 py-2 px-3 rounded-b"
                    style={{
                      backdropFilter: "blur(8px)",
                      background: "rgba(0,0,0,0.4)",
                    }}
                  >
                    <span className="font-inter text-white text-xs font-bold uppercase tracking-wider">
                      {img.name}
                    </span>
                  </div>
                </div>
              ))}

              <div className="flex gap-4">
                {Array.from({ length: 20 }).map((_, i) => (
                  <div key={i} className="film-hole" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
