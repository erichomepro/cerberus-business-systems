"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { services } from "@/lib/content";

export default function Services() {
  return (
    <section id="services" className="relative mx-auto max-w-7xl px-6 py-28 md:px-10">
      <Reveal>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="eyebrow">What we build</span>
            <h2 className="font-display mt-4 max-w-2xl text-[clamp(2rem,4.5vw,3.4rem)] font-bold leading-[1.02] tracking-[-0.02em]">
              One team, the systems that run the operation
            </h2>
          </div>
          <p className="max-w-sm text-[var(--color-text-dim)]">
            We understand your specific processes rather than apply generic templates, then build the tooling around how your team actually works.
          </p>
        </div>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-6">
        {services.map((s, i) => (
          <Reveal
            key={s.id}
            delay={i * 0.07}
            className={s.span === "lg" ? "md:col-span-4" : "md:col-span-2"}
          >
            <motion.article
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 250, damping: 20 }}
              className="glass group relative flex h-full flex-col overflow-hidden rounded-3xl p-7"
            >
              {/* hover glow */}
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: "radial-gradient(circle, rgba(56,232,255,0.35), transparent 60%)" }}
              />
              <span className="eyebrow">{s.eyebrow}</span>
              <h3 className="font-display mt-4 text-2xl font-bold leading-tight tracking-[-0.01em]">
                {s.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-text-dim)]">{s.body}</p>
              <ul className="mt-6 space-y-2.5 border-t border-[var(--color-line)] pt-5">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-sm text-[var(--color-text)]">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-edge)] shadow-[0_0_10px_var(--color-edge)]" />
                    {p}
                  </li>
                ))}
              </ul>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
