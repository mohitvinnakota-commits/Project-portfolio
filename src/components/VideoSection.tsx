"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const ease = [0.25, 0.1, 0.25, 1] as const;

const filmColors = ["#D96B3B", "#D5C944", "#769E33", "#4AA7B4", "#40393B"];

export default function VideoSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="py-24" style={{ padding: "100px 24px" }}>
      <div className="max-w-[1000px] mx-auto">
        <motion.div
          className="flex justify-center mb-5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease }}
        >
          {filmColors.map((c, i) => (
            <div
              key={i}
              className="flex-shrink-0"
              style={{ width: "24px", height: "24px", background: c }}
            />
          ))}
        </motion.div>

        <motion.h2
          className="font-display text-black leading-none text-center uppercase"
          style={{
            fontSize: "clamp(24px, 4vw, 64px)",
            letterSpacing: "-0.02em",
            lineHeight: 0.9,
            fontWeight: 900,
            marginBottom: "40px",
          }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
        >
          FILMS
        </motion.h2>

        <motion.div
          className="relative overflow-hidden w-full cursor-pointer group"
          style={{ aspectRatio: "16/9", border: "2px solid #000" }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          onClick={() => setPlaying(!playing)}
        >
          {playing ? (
            <video
              className="w-full h-full object-cover"
              src="https://framerusercontent.com/assets/placeholder.mp4"
              controls
              autoPlay
            />
          ) : (
            <div className="relative w-full h-full" style={{ background: "#111" }}>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-black/60 flex items-center justify-center backdrop-blur-sm group-hover:bg-black/80 transition-colors" style={{ border: "2px solid rgba(255,255,255,0.3)" }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="#f2f0e8">
                    <polygon points="8,5 19,12 8,19" />
                  </svg>
                </div>
              </div>
              <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(0,0,0,0.4) 0%, transparent 50%, rgba(0,0,0,0.2) 100%)" }} />
              <div className="absolute bottom-4 left-4 font-display text-xs uppercase tracking-[0.1em]" style={{ color: "#f2f0e8" }}>
                PLAY SHOWREEL
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
