"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { brand, nav } from "@/lib/content";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        className={`flex w-full max-w-7xl items-center justify-between rounded-full px-5 transition-all duration-300 ${
          scrolled ? "glass py-2.5 signal-glow" : "py-3.5"
        }`}
      >
        <a href="#top" className="flex items-center gap-2.5">
          <span className="relative grid h-8 w-8 place-items-center">
            <span className="absolute inset-0 rounded-md bg-gradient-to-br from-[var(--color-edge)] to-[var(--color-signal)] opacity-90" />
            <span className="relative font-display text-sm font-extrabold text-[#04122e]">C</span>
          </span>
          <span className="font-display text-[0.95rem] font-bold tracking-tight">
            Cerberus<span className="text-[var(--color-text-dim)]"> Systems</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm text-[var(--color-text-dim)] transition-colors hover:text-[var(--color-text)]"
            >
              {item.label}
            </a>
          ))}
        </div>

        <a href="#contact" className="btn-signal !px-5 !py-2 text-sm">
          Get in touch
        </a>
      </nav>
      <span className="sr-only">{brand.name}</span>
    </motion.header>
  );
}
