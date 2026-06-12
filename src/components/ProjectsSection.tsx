"use client";

import { motion } from "framer-motion";

const ease = [0.25, 0.1, 0.25, 1] as const;

const colors = ["#40393B", "#4AA7B4", "#769E33", "#D5C944", "#D96B3B"];

export default function ProjectsSection() {
  return (
    <section className="relative overflow-hidden" style={{ height: "100vh", width: "100vw" }}>
      <div className="relative w-full h-full flex flex-col items-center justify-center">
        <motion.div
          className="flex"
          style={{ marginTop: "-8vh" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease }}
        >
          {colors.map((c, i) => (
            <div
              key={i}
              className="flex-shrink-0"
              style={{ width: "32px", height: "32px", background: c }}
            />
          ))}
        </motion.div>

        <motion.h1
          className="font-display text-center leading-none uppercase"
          style={{
            color: "#D63A35",
            fontSize: "clamp(28px, 5vw, 80px)",
            letterSpacing: "-0.02em",
            lineHeight: 0.9,
            fontWeight: 900,
            marginTop: "24px",
          }}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease }}
        >
          PROJECTS
        </motion.h1>
      </div>
    </section>
  );
}
