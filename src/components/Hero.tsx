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

export default function Hero() {
  const name = "Julien";
  return (
    <section className="min-h-screen flex flex-col justify-center relative overflow-hidden" style={{ padding: "100px 0 60px" }}>
      <div className="max-w-[1200px] mx-auto w-full px-6">
        <div className="flex flex-col items-center">
          <motion.p
            className="font-display text-black uppercase tracking-[0.15em] text-sm mb-2"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
          >
            The Designer
          </motion.p>

          <h1
            className="font-display text-black leading-none text-center"
            style={{ fontSize: "clamp(60px, 15vw, 180px)", letterSpacing: "-0.03em", perspective: "1500px" }}
          >
            {name.split("").map((letter, i) => (
              <motion.span
                key={i}
                className="inline-block"
                custom={i}
                variants={letterVariants}
                initial="hidden"
                animate="visible"
                style={{ transformStyle: "preserve-3d" }}
              >
                {letter}
              </motion.span>
            ))}
          </h1>

          <div className="flex gap-6 mt-4 font-display text-black uppercase tracking-[0.1em] text-sm">
            {["Figma", "Photography", "2002"].map((item, i) => (
              <motion.span key={item} custom={i + 1} variants={fadeUp} initial="hidden" animate="visible">
                {item}
              </motion.span>
            ))}
          </div>
        </div>

        <div className="flex gap-6 mt-16 justify-center">
          <motion.div className="flex-1 max-w-[45%]" custom={4} variants={fadeUp} initial="hidden" animate="visible">
            <div style={{ aspectRatio: "1.03", border: "2px solid #000" }}>
              <img
                src="https://framerusercontent.com/images/FFh1z4lVkIJqz3O1N9XsEVqD6A.webp?lossless=1&width=1332&height=1290"
                alt="Black and white portrait"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
          <motion.div className="flex-1 max-w-[35%]" custom={5} variants={fadeUp} initial="hidden" animate="visible">
            <div style={{ aspectRatio: "0.724" }}>
              <img
                src="https://framerusercontent.com/images/03ri7Sei6WndQulKDzn4Tfwm6S4.webp?lossless=1&width=940&height=1298"
                alt="Blurred black and white"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>

        <div className="flex justify-between items-end mt-12 max-w-[1200px] mx-auto px-6">
          <motion.p className="font-display text-black uppercase tracking-[0.05em] text-base" custom={6} variants={fadeUp} initial="hidden" animate="visible">
            THalia Hall<br />Chicago.
          </motion.p>
          <motion.p className="font-display text-black uppercase tracking-[0.05em] text-base text-right" custom={7} variants={fadeUp} initial="hidden" animate="visible">
            Everything happens<br />for a reason
          </motion.p>
        </div>
      </div>

      <motion.div className="w-full flex justify-center mt-16" custom={8} variants={fadeUp} initial="hidden" animate="visible">
        <div className="h-px w-[calc(100%-48px)] max-w-[1140px]" style={{ background: "#000" }} />
      </motion.div>
    </section>
  );
}
