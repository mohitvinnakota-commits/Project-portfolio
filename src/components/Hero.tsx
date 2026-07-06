"use client";

import { motion } from "framer-motion";

const ease = [0.25, 0.1, 0.25, 1] as const;

const letterVariants = {
  hidden: { opacity: 0, y: 10, rotateX: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { delay: 0.6 + i * 0.08, duration: 0.7, ease },
  }),
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.3 + i * 0.15, duration: 0.6, ease },
  }),
};

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

export default function Hero() {
  const name = "V. Mohit Chandra";
  return (
    <motion.section
      className="relative flex flex-col items-center justify-center overflow-hidden"
      style={{ minHeight: "100vh", padding: "100px 24px 60px" }}
      variants={sectionVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="flex flex-col items-center justify-center w-full max-w-[1200px] mx-auto text-center">
        <motion.p
          className="font-inter text-black"
          style={{ fontSize: "19px", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.6, marginBottom: "24px" }}
          variants={fadeUp}
          custom={0}
        >
          The Designer
        </motion.p>

        <motion.h1
          className="font-display text-red leading-[0.8em] uppercase text-center"
          style={{ fontSize: "clamp(36px, 7.5vw, 160px)", letterSpacing: "-0.07em", perspective: "1500px", marginBottom: "48px" }}
          variants={fadeUp}
          custom={1}
        >
          {name.split("").map((letter, i) => (
            <motion.span
              key={i}
              className="inline-block"
              custom={i}
              variants={letterVariants}
              style={{ transformStyle: "preserve-3d" }}
            >
              {letter === " " ? "\u00A0" : letter}
            </motion.span>
          ))}
        </motion.h1>

        <motion.div
          className="flex items-center justify-center gap-8 font-inter text-black uppercase text-center"
          style={{ fontSize: "19px", fontWeight: 800, letterSpacing: "-0.02em" }}
          variants={fadeUp}
          custom={2}
        >
          {["Figma", "Photography", "2002"].map((item, i) => (
            <span key={item}>{item}</span>
          ))}
        </motion.div>
      </div>

      <div
        className="flex gap-8 mt-20 w-full max-w-[1400px] mx-auto px-6"
        style={{ height: "clamp(450px, 60vh, 720px)" }}
      >
        <motion.div
          className="overflow-hidden"
          style={{ flex: "1.5", border: "2px solid #000" }}
          variants={fadeUp}
          custom={3}
        >
          <img
            src="https://framerusercontent.com/images/FFh1z4lVkIJqz3O1N9XsEVqD6A.webp?lossless=1&width=1332&height=1290"
            alt="Black and white portrait"
            className="w-full h-full object-cover"
          />
        </motion.div>
        <motion.div
          className="overflow-hidden"
          style={{ flex: "1" }}
          variants={fadeUp}
          custom={4}
        >
          <img
            src="https://framerusercontent.com/images/03ri7Sei6WndQulKDzn4Tfwm6S4.webp?lossless=1&width=940&height=1298"
            alt="Blurred black and white"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>

      <div className="flex justify-between items-end mt-16 w-full max-w-[1400px] mx-auto px-6">
        <motion.p className="font-inter text-black text-sm font-bold uppercase tracking-[0.05em]" variants={fadeUp} custom={5}>
          THalia Hall<br />Chicago.
        </motion.p>
        <motion.p className="font-inter text-black text-sm font-bold uppercase tracking-[0.05em] text-right" variants={fadeUp} custom={6}>
          Everything happens<br />for a reason
        </motion.p>
      </div>

      <motion.div className="w-full flex justify-center mt-16" variants={fadeUp} custom={7}>
        <div className="h-px w-[calc(100%-48px)] max-w-[1340px]" style={{ background: "#000" }} />
      </motion.div>
    </motion.section>
  );
}
