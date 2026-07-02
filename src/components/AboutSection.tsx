"use client";

import { motion } from "framer-motion";

const ease = [0.25, 0.1, 0.25, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.2 + i * 0.15, duration: 0.7, ease } }),
};

const slideUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { delay: 0.6, duration: 0.7, ease } },
};

export default function AboutSection() {
  return (
    <section className="py-24" style={{ background: "#e3e3d7", padding: "100px 24px" }}>
      <div className="max-w-[1200px] mx-auto">
        <motion.h2
          className="font-display text-red leading-[1.2em] mb-12"
          style={{ fontSize: "clamp(48px, 10vw, 110px)", letterSpacing: "-0.04em" }}
          custom={0}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          THAT&apos;S ME
        </motion.h2>

        <div className="grid grid-cols-2 gap-6">
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.7, ease }}
            >
              <img
                src="https://framerusercontent.com/images/VyI0o4XCR6kouMRSAds9fARG0.jpg?width=434&height=542"
                alt=""
                className="w-full object-cover"
                style={{ aspectRatio: "0.8", border: "2px solid #000" }}
              />
            </motion.div>
            <motion.div variants={slideUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <img
                src="https://framerusercontent.com/images/8MsISSzoJzJVpSPEiyOmlnkounI.jpg?width=527&height=430"
                alt=""
                className="w-full object-cover"
                style={{ aspectRatio: "1.225", border: "2px solid #000" }}
              />
            </motion.div>
          </div>
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.7, ease }}
            >
              <img
                src="https://framerusercontent.com/images/ycyFlbVnLn1rpBj7eNt8tzKnUi0.jpg?width=544&height=542"
                alt=""
                className="w-full object-cover"
                style={{ aspectRatio: "1.004", border: "2px solid #000" }}
              />
            </motion.div>
            <motion.div variants={slideUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <img
                src="https://framerusercontent.com/images/fK5XFecxhyU06T72PVUmEh1owLQ.jpg?width=508&height=414"
                alt=""
                className="w-full object-cover"
                style={{ aspectRatio: "1.227", border: "2px solid #000" }}
              />
            </motion.div>
          </div>
        </div>

        <motion.div
          className="flex justify-end items-center gap-6 mt-12"
          custom={4}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2
            className="font-display text-black leading-none"
            style={{ fontSize: "clamp(40px, 8vw, 100px)", letterSpacing: "-0.03em" }}
          >
            COOL <br />RIGHT?
          </h2>
          <div
            className="w-12 h-12 border-2 border-black rounded-full flex items-center justify-center cursor-pointer hover:bg-black hover:text-[#e3e3d7] transition-colors duration-300 flex-shrink-0"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </motion.div>

        <div className="h-px w-full mt-16" style={{ background: "#000" }} />
      </div>
    </section>
  );
}
