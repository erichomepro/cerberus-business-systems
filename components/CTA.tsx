"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";
import { cta, faqs } from "@/lib/content";

function Faq({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <button
      onClick={() => setOpen((o) => !o)}
      className="w-full border-b border-[var(--color-line)] py-5 text-left"
    >
      <div className="flex items-center justify-between gap-4">
        <span className="font-display text-lg font-semibold">{q}</span>
        <span
          className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[var(--color-line)] text-[var(--color-edge)] transition-transform duration-300 ${
            open ? "rotate-45" : ""
          }`}
        >
          +
        </span>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.p
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden text-[var(--color-text-dim)]"
          >
            <span className="mt-3 block max-w-xl leading-relaxed">{a}</span>
          </motion.p>
        )}
      </AnimatePresence>
    </button>
  );
}

export default function CTA() {
  return (
    <section id="contact" className="relative mx-auto max-w-7xl px-6 py-28 md:px-10">
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
        {/* CTA panel */}
        <Reveal className="lg:col-span-6">
          <div className="glass relative h-full overflow-hidden rounded-3xl p-9 md:p-12">
            <div
              className="pointer-events-none absolute inset-0 opacity-70"
              style={{ background: "radial-gradient(120% 80% at 0% 0%, rgba(0,98,255,0.10), transparent 55%)" }}
            />
            <div className="relative">
              <span className="eyebrow">Let&rsquo;s talk</span>
              <h2 className="font-display mt-4 text-[clamp(2rem,4.5vw,3.2rem)] font-bold leading-[1.02] tracking-[-0.02em]">
                {cta.heading}
              </h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-[var(--color-text-dim)]">{cta.body}</p>

              <form className="mt-9 space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    placeholder="Name"
                    className="rounded-xl border border-[var(--color-line)] bg-[var(--color-surface-2)] px-4 py-3 text-sm outline-none transition-colors placeholder:text-[var(--color-text-faint)] focus:border-[var(--color-signal)]"
                  />
                  <input
                    placeholder="Company"
                    className="rounded-xl border border-[var(--color-line)] bg-[var(--color-surface-2)] px-4 py-3 text-sm outline-none transition-colors placeholder:text-[var(--color-text-faint)] focus:border-[var(--color-signal)]"
                  />
                </div>
                <input
                  placeholder="Email"
                  type="email"
                  className="w-full rounded-xl border border-[var(--color-line)] bg-[var(--color-surface-2)] px-4 py-3 text-sm outline-none transition-colors placeholder:text-[var(--color-text-faint)] focus:border-[var(--color-signal)]"
                />
                <textarea
                  placeholder="What are you trying to improve?"
                  rows={3}
                  className="w-full rounded-xl border border-[var(--color-line)] bg-[var(--color-surface-2)] px-4 py-3 text-sm outline-none transition-colors placeholder:text-[var(--color-text-faint)] focus:border-[var(--color-signal)]"
                />
                <button type="submit" className="btn-signal w-full justify-center">
                  {cta.button}
                  <span aria-hidden>&rarr;</span>
                </button>
                <p className="text-center font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[var(--color-text-dim)]">
                  Free, no obligation. We reply within 24 hours.
                </p>
              </form>
            </div>
          </div>
        </Reveal>

        {/* FAQ */}
        <Reveal className="lg:col-span-6" delay={0.1}>
          <span className="eyebrow">Questions</span>
          <h3 className="font-display mt-4 text-3xl font-bold tracking-[-0.02em]">Good to know</h3>
          <div className="mt-8">
            {faqs.map((f) => (
              <Faq key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
