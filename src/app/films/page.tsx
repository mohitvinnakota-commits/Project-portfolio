"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { films as allFilms, type Film } from "@/data/films";
import VideoModal from "@/components/VideoModal";

const ease = [0.25, 0.1, 0.25, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.05 + i * 0.06, duration: 0.7, ease } }),
};

const categories = ["All", "Creative", "Short Film", "Travel", "Documentary", "Commercial"];

type SortKey = "latest" | "oldest" | "alphabetical";

function FilmCard({ film, index, onSelect }: { film: Film; index: number; onSelect: (f: Film) => void }) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const video = el.querySelector("video");
          if (video) video.preload = "metadata";
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      ref={cardRef}
      className="group cursor-pointer overflow-hidden"
      style={{
        aspectRatio: "16/9",
        borderRadius: 12,
        border: "2px solid #000",
        background: "#111",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
      }}
      variants={fadeUp}
      custom={index}
      onClick={() => onSelect(film)}
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.3, ease }}
    >
      <div className="relative w-full h-full overflow-hidden">
        <video
          className="w-full h-full object-cover"
          src={film.src}
          preload="none"
          muted
          playsInline
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-black/60 flex items-center justify-center backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#f2f0e8"><polygon points="8,5 19,12 8,19" /></svg>
          </div>
        </div>
        <div className="absolute bottom-3 right-3 font-inter text-white text-[10px] font-bold px-2 py-1 rounded" style={{ background: "rgba(0,0,0,0.7)" }}>
          {film.duration}
        </div>
      </div>
    </motion.div>
  );
}

export default function FilmsPage() {
  const [selectedFilm, setSelectedFilm] = useState<Film | null>(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState<SortKey>("latest");
  const [visibleCount, setVisibleCount] = useState(6);
  const [pageLoaded, setPageLoaded] = useState(false);

  useEffect(() => {
    setPageLoaded(true);
  }, []);

  const filtered = useMemo(() => {
    let result = [...allFilms];

    if (category !== "All") {
      result = result.filter((f) => f.category === category);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((f) => f.title.toLowerCase().includes(q) || f.category.toLowerCase().includes(q));
    }

    switch (sort) {
      case "latest":
        result.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        break;
      case "oldest":
        result.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
        break;
      case "alphabetical":
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
    }

    return result;
  }, [search, category, sort]);

  const displayed = useMemo(() => filtered.slice(0, visibleCount), [filtered, visibleCount]);
  const hasMore = visibleCount < filtered.length;

  return (
    <motion.section
      className="min-h-screen"
      style={{ padding: "120px 24px 60px", background: "#e3e3d7" }}
      initial={{ opacity: 0 }}
      animate={pageLoaded ? { opacity: 1 } : {}}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-[1200px] mx-auto">
        <motion.h1
          className="font-display text-red leading-[0.8em] uppercase text-center"
          style={{ fontSize: "clamp(36px, 7.5vw, 140px)", letterSpacing: "-0.07em" }}
          initial={{ opacity: 0, y: 40 }}
          animate={pageLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease }}
        >
          FILMS
        </motion.h1>

        <div style={{ height: 40 }} />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
          <div className="relative w-full sm:w-72">
            <input
              type="text"
              placeholder="Search films..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setVisibleCount(6); }}
              className="w-full font-inter text-sm px-4 py-2.5 rounded-lg outline-none"
              style={{
                background: "#fff",
                border: "2px solid #000",
                color: "#111",
              }}
            />
          </div>

          <div className="flex items-center gap-3">
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  className="font-inter text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full transition-colors duration-200 cursor-pointer"
                  style={{
                    background: category === c ? "#111" : "transparent",
                    color: category === c ? "#fff" : "#111",
                    border: "2px solid #111",
                  }}
                  onClick={() => { setCategory(c); setVisibleCount(6); }}
                >
                  {c}
                </button>
              ))}
            </div>

            <select
              value={sort}
              onChange={(e) => { setSort(e.target.value as SortKey); setVisibleCount(6); }}
              className="font-inter text-xs font-bold uppercase tracking-wider px-3 py-2 rounded-lg cursor-pointer outline-none"
              style={{
                background: "#fff",
                border: "2px solid #000",
                color: "#111",
              }}
            >
              <option value="latest">Latest</option>
              <option value="oldest">Oldest</option>
              <option value="alphabetical">A-Z</option>
            </select>
          </div>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={fadeUp}
          initial="hidden"
          animate={pageLoaded ? "visible" : "hidden"}
        >
          {displayed.map((film, i) => (
            <FilmCard key={film.id} film={film} index={i} onSelect={setSelectedFilm} />
          ))}
        </motion.div>

        {hasMore && (
          <motion.div
            className="flex justify-center mt-12"
            initial={{ opacity: 0 }}
            animate={pageLoaded ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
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
              onClick={() => setVisibleCount((c) => c + 6)}
            >
              LOAD MORE
            </button>
          </motion.div>
        )}

        {!hasMore && filtered.length > 0 && (
          <p className="font-inter text-black/50 text-xs text-center mt-10 uppercase tracking-wider">
            All {filtered.length} films loaded
          </p>
        )}

        {filtered.length === 0 && (
          <p className="font-inter text-black/50 text-sm text-center mt-16 uppercase tracking-wider">
            No films match your search
          </p>
        )}
      </div>

      <AnimatePresence>
        {selectedFilm && <VideoModal film={selectedFilm} onClose={() => setSelectedFilm(null)} />}
      </AnimatePresence>
    </motion.section>
  );
}
