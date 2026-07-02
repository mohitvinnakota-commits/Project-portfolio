"use client";

import { useRef, useState, useEffect } from "react";
import { animate } from "framer-motion";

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

const CANISTER_H = 513;
const STRIP_H = 385;
const TRACK_H = 48;
const HOLE_W = 20;
const HOLE_H = 40;
const HOLE_GAP = 48;
const FRAME_W = 165;
const FRAME_H = 242;
const FRAME_GAP = 70;
const CANISTER_W = 287;
const HOLE_COUNT = 22;
const CANISTER_OFFSET = 124;
const ROLL_CENTER = Math.round((CANISTER_W - CANISTER_OFFSET) / 2);
const STRIP_LEFT = 0;

function StripContent({
  onFrameClick,
  revealed,
}: {
  onFrameClick: (img: { src: string; name: string }) => void;
  revealed: boolean;
}) {
  return (
    <div className="flex-shrink-0 flex flex-col" style={{ height: "100%" }}>
        <div
          className="flex items-center pointer-events-none"
          style={{ flex: "0 0 auto", height: TRACK_H, gap: HOLE_GAP, paddingLeft: 0 }}
        >
          {Array.from({ length: HOLE_COUNT }).map((_, i) => (
            <div
              key={`t${i}`}
              style={{
                width: HOLE_W,
                height: HOLE_H,
                borderRadius: 4,
                background: "#0a0a0a",
                border: "3px solid #333",
                boxShadow: "inset 0 1px 3px rgba(0,0,0,0.7)",
                flexShrink: 0,
              }}
            />
          ))}
          <div style={{ width: HOLE_GAP, flexShrink: 0 }} />
        </div>

      <div
        className="flex items-center flex-1 pointer-events-none transition-opacity duration-500 ease-out"
        style={{ paddingLeft: 0, gap: FRAME_GAP, opacity: revealed ? 1 : 0 }}
      >
        {filmImages.map((img, i) => (
          <div
            key={i}
            className="flex-shrink-0 relative pointer-events-auto overflow-hidden transition-transform duration-300 ease-out hover:scale-[1.04]"
            style={{
              width: FRAME_W,
              height: FRAME_H,
              border: "3px solid #242424",
              borderRadius: 6,
              boxShadow: "0 6px 20px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.04)",
              background: "#111",
              padding: 6,
              cursor: "pointer",
            }}
            onClick={() => onFrameClick(img)}
          >
            <div className="w-full h-full overflow-hidden" style={{ borderRadius: 1 }}>
              <img
                src={img.src}
                alt={img.name}
                className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-105"
                draggable={false}
              />
            </div>
          </div>
        ))}
        <div style={{ width: FRAME_GAP, flexShrink: 0 }} />
      </div>

        <div
          className="flex items-center pointer-events-none"
          style={{ flex: "0 0 auto", height: TRACK_H, gap: HOLE_GAP, paddingLeft: 0 }}
        >
          {Array.from({ length: HOLE_COUNT }).map((_, i) => (
            <div
              key={`b${i}`}
              style={{
                width: HOLE_W,
                height: HOLE_H,
                borderRadius: 4,
                background: "#0a0a0a",
                border: "3px solid #333",
                boxShadow: "inset 0 1px 3px rgba(0,0,0,0.7)",
                flexShrink: 0,
              }}
            />
          ))}
          <div style={{ width: HOLE_GAP, flexShrink: 0 }} />
        </div>
    </div>
  );
}

export default function KodakFilm() {
  const trackRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<ReturnType<typeof animate> | null>(null);
  const [selectedImage, setSelectedImage] = useState<{ src: string; name: string } | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    track.style.transform = "scaleX(0)";

    const openAnim = animate(
      track,
      { scaleX: [0, 1] },
      { duration: 1.8, ease: [0.645, 0.045, 0.355, 1], delay: 0.3 }
    );

    openAnim.finished.then(() => {
      track.style.transform = "none";
      setRevealed(true);

      setTimeout(() => {
        if (stripRef.current) {
          const marquee = animate(
            stripRef.current,
            { x: ["-50%", "0%"] },
            { repeat: Infinity, duration: 32, ease: "linear", repeatType: "loop" }
          );
          marqueeRef.current = marquee as unknown as ReturnType<typeof animate>;
        }
      }, 500);
    });

    return () => openAnim.stop();
  }, []);

  useEffect(() => {
    if (!selectedImage) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedImage]);

  return (
    <>
      <section className="relative select-none" style={{ background: "#e3e3d7" }}>
          <div
            className="relative overflow-hidden"
            style={{
              height: CANISTER_H,
              background: "transparent",
              boxShadow: "none",
            }}
          >
          <div
            className="absolute overflow-hidden"
            style={{
              left: STRIP_LEFT,
              right: 0,
              top: "50%",
              height: STRIP_H,
              transform: "translateY(-50%)",
            }}
            onMouseEnter={() => marqueeRef.current?.pause()}
            onMouseLeave={() => marqueeRef.current?.play()}
          >
            <div
              ref={trackRef}
              style={{ height: "100%", width: "100%", willChange: "transform", transformOrigin: "left center" }}
            >
              <div
                ref={stripRef}
                className="flex"
                style={{
                  height: "100%",
                  width: "max-content",
                  willChange: "transform",
                  background: "linear-gradient(180deg, #1c1c1c 0%, #111 100%)",
                }}
              >
                <StripContent onFrameClick={setSelectedImage} revealed={revealed} />
                <StripContent onFrameClick={setSelectedImage} revealed={revealed} />
              </div>
            </div>
          </div>

          <div
            className="absolute pointer-events-none"
            style={{
              top: 0,
              bottom: 0,
              width: CANISTER_W,
              left: -CANISTER_OFFSET,
              boxShadow: "6px 0 40px rgba(0,0,0,0.3)",
              transform: "scale(0.86)",
              transformOrigin: `${CANISTER_OFFSET}px center`,
            }}
          >
            <img
              src={filmCanister}
              alt="Kodak film canister"
              className="w-full h-full object-cover"
              draggable={false}
            />
          </div>
        </div>
      </section>

      {selectedImage && (
        <div
          className="fixed inset-0 z-[10000] flex items-center justify-center"
          style={{ background: "rgba(0,0,0,0.85)" }}
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.src}
              alt={selectedImage.name}
              className="max-w-[90vw] max-h-[90vh] object-contain rounded shadow-2xl"
            />
            <button
              className="absolute -top-10 right-0 text-white text-3xl hover:opacity-70 transition-opacity"
              onClick={() => setSelectedImage(null)}
              style={{ background: "none", border: "none", cursor: "pointer", lineHeight: 1 }}
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </>
  );
}
