"use client";

import { motion } from "framer-motion";
import KodakFilm from "@/components/KodakFilm";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.15 + i * 0.1, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as const } }),
};

export default function ProjectsSection() {
  return (
    <section className="py-24" style={{ background: "#e3e3d7", padding: "100px 24px", overflowX: "clip" }}>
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
          PROJECTS
        </motion.h2>

        <div style={{ height: 50 }} />
      </div>

      <div style={{ margin: "0 -24px" }}>
        <KodakFilm />
      </div>
    </section>
  );
}
