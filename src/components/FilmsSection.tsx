"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { films, type Film } from "@/data/films";
import VideoModal from "@/components/VideoModal";

const ease = [0.25, 0.1, 0.25, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.1 + i * 0.1, duration: 0.7, ease } }),
};

function FeaturedVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.intersectionRatio >= 0.5),
      { threshold: [0, 0.5, 1] }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isVisible) {
      video.play().catch(() => {});
      setReady(true);
    } else {
      video.pause();
    }
  }, [isVisible]);

  return (
    <motion.div
      ref={containerRef}
      className="relative overflow-hidden mx-auto cursor-pointer"
      style={{
        width: "85%",
        aspectRatio: "16/9",
        borderRadius: 14,
        border: "2px solid #000",
        boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
        background: "#111",
      }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease }}
    >
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        src={films[0].src}
        muted
        loop
        playsInline
        preload="metadata"
      />
      {!ready && (
        <div className="absolute inset-0 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.3)" }}>
          <div className="w-20 h-20 rounded-full bg-black/60 flex items-center justify-center backdrop-blur-sm" style={{ border: "2px solid rgba(255,255,255,0.3)" }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="#f2f0e8"><polygon points="8,5 19,12 8,19" /></svg>
          </div>
        </div>
      )}
    </motion.div>
  );
}

export default function FilmsSection() {
  const [selectedFilm, setSelectedFilm] = useState<Film | null>(null);
  const router = useRouter();

  return (
    <>
      <section className="py-24" style={{ background: "#e3e3d7", padding: "20px 24px 100px" }}>
        <div className="max-w-[1200px] mx-auto">
          <motion.h2
            className="font-display text-red leading-[0.8em] uppercase text-center"
            style={{ fontSize: "clamp(36px, 7.5vw, 140px)", letterSpacing: "-0.07em" }}
            custom={0}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            FILMS
          </motion.h2>

          <div style={{ height: 60 }} />

          <FeaturedVideo />

          <motion.div
            className="flex justify-center mt-12"
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <button
              className="font-inter text-sm font-bold uppercase tracking-[0.12em] px-10 py-3.5 rounded-full transition-colors duration-300 cursor-pointer"
              style={{
                background: "#111",
                color: "#fff",
                border: "none",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#D62828")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#111")}
              onClick={() => router.push("/films")}
            >
              VIEW ALL FILMS
            </button>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {selectedFilm && <VideoModal film={selectedFilm} onClose={() => setSelectedFilm(null)} />}
      </AnimatePresence>
    </>
  );
}
