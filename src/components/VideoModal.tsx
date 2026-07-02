"use client";

import { useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Film } from "@/data/films";

const ease = [0.25, 0.1, 0.25, 1] as const;

export default function VideoModal({ film, onClose }: { film: Film; onClose: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play();
    else video.pause();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const handler = (e: KeyboardEvent) => {
      switch (e.key) {
        case " ":
          e.preventDefault();
          togglePlay();
          break;
        case "Escape":
          onClose();
          break;
        case "ArrowLeft":
          video.currentTime = Math.max(0, video.currentTime - 5);
          break;
        case "ArrowRight":
          video.currentTime = Math.min(video.duration, video.currentTime + 5);
          break;
        case "m":
        case "M":
          video.muted = !video.muted;
          break;
        case "f":
        case "F":
          if (document.fullscreenElement) document.exitFullscreen();
          else video.requestFullscreen();
          break;
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [togglePlay, onClose]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[10000] flex items-center justify-center p-4"
        style={{ background: "rgba(0,0,0,0.9)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
      >
        <motion.div
          className="relative w-full max-w-5xl"
          style={{ aspectRatio: "16/9" }}
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.92, opacity: 0 }}
          transition={{ duration: 0.3, ease }}
          onClick={(e) => e.stopPropagation()}
        >
          <video
            ref={videoRef}
            className="w-full h-full rounded-lg shadow-2xl"
            src={film.src}
            controls
            autoPlay
            playsInline
          />
          <button
            className="absolute -top-11 right-0 text-white/80 hover:text-white text-3xl transition-colors duration-200"
            onClick={onClose}
            style={{ background: "none", border: "none", cursor: "pointer", lineHeight: 1 }}
          >
            &times;
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
