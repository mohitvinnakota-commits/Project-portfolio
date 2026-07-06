"use client";

import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ─── Assets ─── */
const filmCanister =
  "https://framerusercontent.com/images/H6HVLYknWbJwORYGkXqkOOlkSlk.webp?width=1536&height=2742";

const filmImages = [
  { name: "The Quiet Frame", src: "https://framerusercontent.com/images/MAICvu30gzVRiLdmzlo78ldg.jpg?scale-down-to=2048&width=1600&height=2400" },
  { name: "After Midnight", src: "https://framerusercontent.com/images/5KEqwfMagg9nPHUyUiHwWd1PKY.jpg?scale-down-to=2048&width=1808&height=2400" },
  { name: "Fading Echoes", src: "https://framerusercontent.com/images/xHCd0vDdCSDRAUvrDuToXj3rSw.jpg?scale-down-to=2048&width=2293&height=2389" },
  { name: "Still Movement", src: "https://framerusercontent.com/images/f4zrOOu1mmGducZ3itAKZ11k.jpg?scale-down-to=2048&width=1808&height=2400" },
  { name: "Soft Grain", src: "https://framerusercontent.com/images/UbEbxo8GdPAgtCSocyXJ32VvWE.jpg?scale-down-to=2048&width=1770&height=2386" },
  { name: "Vanishing Point", src: "https://framerusercontent.com/images/FFh1z4lVkIJqz3O1N9XsEVqD6A.webp" },
];

/* ─── Layout Constants ─── */
const STRIP_H = 390;
const SPROCKET_TRACK_H = 28;
const HOLE_W = 14;
const HOLE_H = 20;
const HOLE_GAP = 16;
const HOLE_RADIUS = 3;
const FRAME_W = 300;
const FRAME_H = STRIP_H - SPROCKET_TRACK_H * 2 - 10;
const FRAME_GAP = 22;
const FRAME_PAD = 4;
const HOLE_COUNT = 65;

const CANISTER_W = 240;
const CANISTER_H = 540;
const CANISTER_LEFT = -60;
const PAGE_BG = "#e3e3d7";

/* Derived */
const CANISTER_RIGHT_EDGE = CANISTER_W + CANISTER_LEFT;
const STRIP_LEFT = CANISTER_RIGHT_EDGE - 55;

/* ─── Film strip background ─── */
const STRIP_BG =
  "linear-gradient(180deg, #1d1d1d 0%, #161616 30%, #121212 50%, #161616 70%, #1d1d1d 100%)";

/* ═══════════════════════════════════════════
   Sprocket Track
   ═══════════════════════════════════════════ */
function SprocketTrack({ count = HOLE_COUNT }: { count?: number }) {
  return (
    <div
      className="flex items-center shrink-0"
      style={{
        height: SPROCKET_TRACK_H,
        gap: HOLE_GAP,
        paddingLeft: 14,
        paddingRight: 14,
      }}
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="shrink-0"
          style={{
            width: HOLE_W,
            height: HOLE_H,
            borderRadius: HOLE_RADIUS,
            background: PAGE_BG,
            boxShadow:
              "inset 0 1px 2px rgba(0,0,0,0.5), 0 0 0 0.5px rgba(60,60,60,0.4)",
          }}
        />
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════
   Main Component
   ═══════════════════════════════════════════ */
export default function KodakFilm() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const [selectedImage, setSelectedImage] = useState<{
    src: string;
    name: string;
  } | null>(null);

  /* ── GSAP ScrollTrigger with pin ── */
  useEffect(() => {
    const section = sectionRef.current;
    const strip = stripRef.current;
    if (!section || !strip) return;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let ctx: any;

    const timer = setTimeout(() => {
      const totalW = strip.scrollWidth;
      const vw = window.innerWidth;
      // End position: last frame's right edge aligns with viewport right edge
      const endX = Math.min(0, vw - STRIP_LEFT - totalW);
      const startX = -totalW;
      const travel = endX - startX;
      const scrollDist = Math.max(travel * 1.2, vw * 1.5);

      ctx = gsap.context(() => {
        gsap.fromTo(
          strip,
          { x: startX },
          {
            x: endX,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "+=" + scrollDist,
              pin: true,
              scrub: 1,
              anticipatePin: 1,
            },
          }
        );
      });
    }, 80);

    return () => {
      clearTimeout(timer);
      ctx?.revert();
    };
  }, []);

  /* ── Escape key for lightbox ── */
  useEffect(() => {
    if (!selectedImage) return;
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [selectedImage]);

  return (
    <>
      {/* ═══ Pinned Section ═══ */}
      <section
        ref={sectionRef}
        className="relative select-none"
        style={{ height: "100vh", background: PAGE_BG, overflow: "hidden" }}
      >
        {/* ── Film Strip ── */}
        <div
          style={{
            position: "absolute",
            left: STRIP_LEFT,
            top: "50%",
            transform: "translateY(-50%)",
            height: STRIP_H,
            zIndex: 2,
          }}
        >
          <div
            ref={stripRef}
            className="flex"
            style={{
              height: "100%",
              willChange: "transform",
            }}
          >
            {/* Single continuous strip */}
            <div
              className="film-strip-body flex flex-col shrink-0"
              style={{
                height: "100%",
                background: STRIP_BG,
                borderRadius: 6,
                overflow: "hidden",
                position: "relative",
                boxShadow: [
                  "0 12px 48px rgba(0,0,0,0.45)",
                  "0 2px 6px rgba(0,0,0,0.3)",
                  "inset 0 1px 0 rgba(255,255,255,0.06)",
                  "inset 0 -1px 0 rgba(255,255,255,0.03)",
                ].join(", "),
              }}
            >
              <SprocketTrack />

              {/* Image Frames */}
              <div
                className="flex-1 flex items-center"
                style={{ gap: FRAME_GAP, padding: `0 ${FRAME_GAP}px` }}
              >
                {filmImages.map((img, i) => (
                  <div
                    key={i}
                    className="shrink-0 relative overflow-hidden cursor-pointer transition-transform duration-300 ease-out hover:scale-[1.04]"
                    style={{
                      width: FRAME_W,
                      height: FRAME_H,
                      borderRadius: 5,
                      border: "3px solid #272727",
                      background: "#0c0c0c",
                      boxShadow:
                        "0 4px 16px rgba(0,0,0,0.45), inset 0 0 0 1px rgba(255,255,255,0.04)",
                    }}
                    onClick={() => setSelectedImage(img)}
                  >
                    <div
                      className="w-full h-full overflow-hidden"
                      style={{ padding: FRAME_PAD }}
                    >
                      <img
                        src={img.src}
                        alt={img.name}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-105"
                        style={{ borderRadius: 2 }}
                        draggable={false}
                      />
                    </div>
                    {/* Label pill */}
                    <div
                      className="absolute bottom-3 left-3 pointer-events-none"
                      style={{
                        padding: "10px 16px",
                        background: "rgba(0, 0, 0, 0.38)",
                        backdropFilter: "blur(12px)",
                        WebkitBackdropFilter: "blur(12px)",
                        borderRadius: 8,
                        color: "rgba(255, 255, 255, 0.92)",
                        fontSize: 13,
                        fontWeight: 500,
                        letterSpacing: "0.04em",
                      }}
                    >
                      {img.name}
                    </div>
                  </div>
                ))}
              </div>

              <SprocketTrack />
            </div>
          </div>
        </div>

        {/* ── Film Canister (highest z-index, overlaps strip) ── */}
        <div
          className="absolute pointer-events-none"
          style={{
            left: CANISTER_LEFT,
            top: "50%",
            transform: "translateY(-50%)",
            width: CANISTER_W,
            height: CANISTER_H,
            zIndex: 10,
            filter: "drop-shadow(2px 4px 12px rgba(0,0,0,0.2))",
          }}
        >
          <img
            src={filmCanister}
            alt="Kodak film canister"
            className="w-full h-full object-cover"
            draggable={false}
          />
        </div>
      </section>

      {/* ═══ Lightbox Modal ═══ */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[10000] flex items-center justify-center"
          style={{
            background: "rgba(0,0,0,0.88)",
            backdropFilter: "blur(8px)",
          }}
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedImage.src}
              alt={selectedImage.name}
              className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg shadow-2xl"
            />
            <p
              className="text-center mt-4 font-inter"
              style={{
                color: "rgba(255,255,255,0.7)",
                fontSize: 15,
                letterSpacing: "0.05em",
              }}
            >
              {selectedImage.name}
            </p>
            <button
              className="absolute -top-10 right-0 text-white text-3xl hover:opacity-70 transition-opacity"
              onClick={() => setSelectedImage(null)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                lineHeight: 1,
              }}
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </>
  );
}
