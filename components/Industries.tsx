"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";
import { industries } from "@/lib/content";

export default function Industries() {
  const [active, setActive] = useState(0);
  const current = industries[active];

  return (
    <section id="industries" className="relative mx-auto max-w-7xl px-6 py-28 md:px-10">
      <Reveal>
        <span className="eyebrow">Proven across industries</span>
        <h2 className="font-display mt-4 max-w-3xl text-[clamp(2rem,4.5vw,3.4rem)] font-bold leading-[1.02] tracking-[-0.02em]">
          Practical technology, tuned to your world
        </h2>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Selector */}
        <Reveal className="lg:col-span-5">
          <div className="flex flex-col">
            {industries.map((ind, i) => (
              <button
                key={ind.id}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className="group relative flex items-center justify-between border-b border-[var(--color-line)] py-5 text-left"
              >
                <span
                  className={`font-display text-2xl font-bold tracking-tight transition-colors md:text-3xl ${
                    i === active ? "text-[var(--color-text)]" : "text-[var(--color-text-dim)] group-hover:text-[var(--color-text)]"
                  }`}
                >
                  {ind.name}
                </span>
                <span
                  className={`font-mono text-xs transition-all ${
                    i === active ? "text-[var(--color-edge)] opacity-100" : "opacity-0 group-hover:opacity-60"
                  }`}
                >
                  0{i + 1}
                </span>
                {i === active && (
                  <motion.span
                    layoutId="ind-active"
                    className="absolute -left-3 top-1/2 h-8 w-[3px] -translate-y-1/2 rounded-full bg-[var(--color-edge)] shadow-[0_0_12px_var(--color-edge)]"
                  />
                )}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Detail */}
        <div className="lg:col-span-7">
          <div className="glass relative h-full overflow-hidden rounded-3xl p-8 md:p-12">
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full blur-3xl"
              style={{ background: "radial-gradient(circle, rgba(43,123,255,0.3), transparent 60%)" }}
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="eyebrow">{current.name}</span>
                <h3 className="font-display mt-4 text-3xl font-bold leading-tight tracking-[-0.01em] md:text-4xl">
                  {current.headline}
                </h3>
                <p className="mt-5 max-w-lg text-lg leading-relaxed text-[var(--color-text-dim)]">
                  {current.body}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
