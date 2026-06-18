"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, animate } from "framer-motion";
import { stats } from "@/lib/content";

function Counter({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref}>
      {prefix}
      {Math.round(display).toLocaleString()}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section id="results" className="relative border-y border-[var(--color-line)] bg-[var(--color-ink-2)]">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-0 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="group relative px-6 py-12 md:px-8 md:py-16">
            <div className="font-display text-[clamp(2.4rem,5vw,3.6rem)] font-bold leading-none tracking-[-0.03em] text-gradient">
              <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
            </div>
            <p className="mt-4 max-w-[14rem] text-sm leading-relaxed text-[var(--color-text-dim)]">{s.label}</p>
            <span className="absolute inset-x-6 top-0 h-px edge-line opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </div>
        ))}
      </div>
    </section>
  );
}
