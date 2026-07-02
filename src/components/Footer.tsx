"use client";

import { motion } from "framer-motion";

const ease = [0.25, 0.1, 0.25, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.1 + i * 0.1, duration: 0.6, ease } }),
};

export default function Footer() {
  return (
    <footer
      className="flex flex-col items-center justify-center"
      style={{
        minHeight: "100vh",
        background: "#e3e3d7",
        padding: "60px 24px",
      }}
    >
      <motion.h1
        className="font-display text-red uppercase text-center leading-none select-none"
        style={{
          fontSize: "clamp(7rem, 18vw, 18rem)",
          letterSpacing: "-0.03em",
          fontWeight: 900,
        }}
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      >
        THE END.
      </motion.h1>

      <div className="grid grid-cols-2 gap-8 max-w-xl mx-auto text-center mt-16">
        <motion.div variants={fadeUp} custom={1} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <p className="font-display text-black text-sm uppercase tracking-[0.1em] mb-4">mY lINKS</p>
          <div className="space-y-2">
            {[
              { label: "INSTAGRAM", href: "https://www.instagram.com/mohitchandraa?igsh=ZzlxaTZqN3ltZnBh" },
              { label: "EMAIL", href: "mailto:mohit.vinnakota@gmail.com" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener"
                className="block font-display text-[#111111] text-xs uppercase tracking-[0.15em] hover:text-[#D62828] focus-visible:text-[#D62828] transition-colors duration-300 ease-in-out"
              >
                {link.label}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div variants={fadeUp} custom={2} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <p className="font-display text-black text-sm uppercase tracking-[0.1em] mb-4">cREDITS</p>
          <div className="space-y-2">
            <p className="font-display text-black text-xs uppercase tracking-[0.15em]">DEVELOPED BY</p>
            <a
              href="https://www.madebyoversight.com/"
              target="_blank"
              rel="noopener"
              className="block font-display text-[#111111] text-xs uppercase tracking-[0.15em] hover:text-[#D62828] focus-visible:text-[#D62828] transition-colors duration-300 ease-in-out"
            >
              OVERSIGHT
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
