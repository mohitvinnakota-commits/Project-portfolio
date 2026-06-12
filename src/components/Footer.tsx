"use client";

import { motion } from "framer-motion";

const ease = [0.25, 0.1, 0.25, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.1 + i * 0.1, duration: 0.6, ease } }),
};

export default function Footer() {
  return (
    <footer className="py-24" style={{ padding: "100px 24px 60px" }}>
      <div className="max-w-[1200px] mx-auto">
        <motion.h1
          className="font-display text-black leading-none text-center mb-16"
          style={{ fontSize: "clamp(60px, 15vw, 200px)", letterSpacing: "-0.03em" }}
          variants={fadeUp} custom={0} initial="hidden" whileInView="visible" viewport={{ once: true }}
        >
          The end.
        </motion.h1>

        <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto text-center">
          <motion.div variants={fadeUp} custom={1} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <p className="font-display text-black text-sm uppercase tracking-[0.1em] mb-4">mY lINKS</p>
            <div className="space-y-2">
              <a href="https://instagram.com" target="_blank" rel="noopener" className="block font-display text-black text-xs uppercase tracking-[0.15em] hover:opacity-60 transition-opacity">INSTAGRAM</a>
              <a href="https://x.com" target="_blank" rel="noopener" className="block font-display text-black text-xs uppercase tracking-[0.15em] hover:opacity-60 transition-opacity">TWITTER</a>
              <a href="mailto:contact@email.com" className="block font-display text-black text-xs uppercase tracking-[0.15em] hover:opacity-60 transition-opacity">EMAIL</a>
              <a href="https://behance.com" target="_blank" rel="noopener" className="block font-display text-black text-xs uppercase tracking-[0.15em] hover:opacity-60 transition-opacity">BEHANCE</a>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} custom={2} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <p className="font-display text-black text-sm uppercase tracking-[0.1em] mb-4">cREDITS</p>
            <div className="space-y-2">
              <p className="font-display text-black text-xs uppercase tracking-[0.15em]">DEVELOPED BY</p>
              <a href="https://www.madebyoversight.com/" target="_blank" rel="noopener" className="block font-display text-black text-xs uppercase tracking-[0.15em] hover:opacity-60 transition-opacity">OVERSIGHT</a>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} custom={3} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <p className="font-display text-black text-sm uppercase tracking-[0.1em] mb-4">POWERED BY</p>
            <a href="https://framer.com" target="_blank" rel="noopener" className="block font-display text-black text-xs uppercase tracking-[0.15em] hover:opacity-60 transition-opacity">FRAMER</a>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
