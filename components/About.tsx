"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { about, proof } from "@/lib/content";

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden border-t border-[var(--color-line)] bg-[var(--color-ink-2)] py-28">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-50" />
      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <span className="eyebrow">About Cerberus</span>
            <h2 className="font-display mt-4 text-[clamp(2rem,4.5vw,3.4rem)] font-bold leading-[1.02] tracking-[-0.02em]">
              {about.heading}
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--color-text-dim)]">{about.body}</p>

            <div className="mt-10 space-y-px">
              {about.team.map((m, i) => (
                <Reveal key={m.name} delay={i * 0.08}>
                  <div className="border-t border-[var(--color-line)] py-5">
                    <div className="font-display text-lg font-bold">{m.name}</div>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--color-text-dim)]">{m.role}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>

          {/* Proof */}
          <div className="lg:col-span-6 lg:pl-8">
            <div className="flex h-full flex-col justify-center gap-6">
              {proof.map((p, i) => (
                <Reveal key={i} delay={i * 0.12}>
                  <motion.figure
                    whileHover={{ y: -4 }}
                    className="glass relative overflow-hidden rounded-3xl p-8"
                  >
                    <div className="font-display text-5xl leading-none text-[var(--color-edge)]">&ldquo;</div>
                    <blockquote className="mt-2 text-lg leading-relaxed text-[var(--color-text)]">
                      {p.quote}
                    </blockquote>
                    <figcaption className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-text-dim)]">
                      {p.author} / {p.org}
                    </figcaption>
                  </motion.figure>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
