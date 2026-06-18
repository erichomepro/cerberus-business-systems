"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { brand } from "@/lib/content";

// WebGL is client-only; render nothing on the server to avoid hydration churn.
const HeroCanvas = dynamic(() => import("./HeroCanvas"), { ssr: false });

const headline = ["Helping", "businesses", "do what", "they do,", "better."];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
};
const wordUp = {
  hidden: { y: "110%", opacity: 0 },
  show: { y: "0%", opacity: 1, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden grid-lines">
      {/* Gradient mesh atmosphere */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div
          className="absolute -top-1/3 left-1/2 h-[80vh] w-[80vw] -translate-x-1/2 rounded-full blur-[120px]"
          style={{ background: "radial-gradient(circle, rgba(43,123,255,0.28), transparent 60%)" }}
        />
        <div
          className="absolute bottom-0 right-0 h-[55vh] w-[45vw] rounded-full blur-[130px]"
          style={{ background: "radial-gradient(circle, rgba(56,232,255,0.18), transparent 60%)" }}
        />
      </div>

      {/* WebGL network */}
      <div className="absolute inset-0 z-[1]">
        <HeroCanvas />
      </div>

      {/* Content */}
      <div className="relative z-[2] mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-6 pt-28 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-7 flex items-center gap-3"
        >
          <span className="h-px w-10 edge-line" />
          <span className="eyebrow">Business Systems / Est. {brand.founded}</span>
        </motion.div>

        <motion.h1
          variants={container}
          initial="hidden"
          animate="show"
          className="font-display max-w-5xl text-[clamp(2.6rem,8vw,6.4rem)] font-bold leading-[0.95] tracking-[-0.03em]"
        >
          {headline.map((word, i) => (
            <span key={i} className="block overflow-hidden">
              <motion.span
                variants={wordUp}
                className={`inline-block ${i === headline.length - 1 ? "text-gradient" : ""}`}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-8 max-w-xl text-lg leading-relaxed text-[var(--color-text-dim)]"
        >
          {brand.lede}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a href="#contact" className="btn-signal">
            Book a free consultation
            <span aria-hidden>&rarr;</span>
          </a>
          <a href="#services" className="btn-ghost">
            Explore what we build
          </a>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 z-[2] -translate-x-1/2 font-mono text-[0.65rem] uppercase tracking-[0.3em] text-[var(--color-text-dim)]"
      >
        <span className="inline-block animate-bounce">Scroll</span>
      </motion.div>
    </section>
  );
}
