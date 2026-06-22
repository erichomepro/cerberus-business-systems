"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { brand } from "@/lib/content";

const headline = ["Helping", "businesses", "do what they", "do, better."];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.12 } },
};
const wordUp = {
  hidden: { y: "112%" },
  show: { y: "0%", transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden grid-lines">
      {/* faint three-wolf brand watermark for depth */}
      <Image
        src="/brand/wolf-mark.png"
        alt=""
        aria-hidden
        width={1424}
        height={831}
        className="pointer-events-none absolute bottom-[-10%] left-1/2 z-0 w-[min(860px,78%)] -translate-x-1/2 select-none opacity-[0.06] mix-blend-multiply"
      />
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-20 pt-36 md:px-10 lg:grid-cols-12 lg:gap-10 lg:pt-40">
        {/* Left: kinetic typography */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="chip mb-7"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-signal)]" />
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.22em]">
              Business systems studio / Est. {brand.founded}
            </span>
          </motion.div>

          <motion.h1
            variants={container}
            initial="hidden"
            animate="show"
            className="font-display text-[clamp(2.6rem,6.4vw,5.4rem)] font-extrabold leading-[0.95] tracking-[-0.035em]"
          >
            {headline.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  variants={wordUp}
                  className={`inline-block ${i === headline.length - 1 ? "text-[var(--color-signal)]" : ""}`}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-7 max-w-md text-lg leading-relaxed text-[var(--color-text-dim)]"
          >
            We help organizations streamline operations, automate the busywork, and accelerate growth with technology built around how your team actually works.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a href="#contact" className="btn-signal">
              Book a free consultation
              <span aria-hidden>&rarr;</span>
            </a>
            <a href="#services" className="btn-ghost">
              See what we build
            </a>
          </motion.div>
        </div>

        {/* Right: cinematic video panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <div className="glass relative overflow-hidden rounded-[26px] p-2">
            <div className="relative overflow-hidden rounded-[18px]">
              <video
                className="aspect-[4/3] w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                poster="/hero-poster.jpg"
              >
                <source src="/hero.mp4" type="video/mp4" />
              </video>
              {/* brand-blue grade + readability scrim */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{ background: "linear-gradient(160deg, rgba(0,98,255,0.10), transparent 45%, rgba(7,12,24,0.32))" }}
              />
              {/* overlay UI */}
              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white/85 px-3 py-1.5 backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-ok)] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-ok)]" />
                </span>
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-[var(--color-text)]">
                  Systems online
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <p className="font-display text-lg font-bold text-white drop-shadow">
                  Operations, automated.
                </p>
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-white/80">
                  Cerberus engine
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
