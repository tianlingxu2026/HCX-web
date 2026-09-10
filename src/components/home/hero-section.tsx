"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useRef, type MouseEvent } from "react";
import { HeroBooth } from "./visuals";

export function HeroSection() {
  const reduce = useReducedMotion();
  const frame = useRef<HTMLElement>(null);
  const glowX = useMotionValue(720);
  const glowY = useMotionValue(220);
  const x = useSpring(glowX, { stiffness: 50, damping: 20 });
  const y = useSpring(glowY, { stiffness: 50, damping: 20 });

  function onMove(event: MouseEvent<HTMLElement>) {
    if (reduce || !frame.current) return;
    const rect = frame.current.getBoundingClientRect();
    glowX.set(event.clientX - rect.left);
    glowY.set(event.clientY - rect.top);
  }

  return (
    <section
      ref={frame}
      id="top"
      onMouseMove={onMove}
      className="relative isolate overflow-hidden bg-offwhite pt-28 lg:pt-32"
    >
      <div className="arch-grid pointer-events-none absolute inset-0 opacity-70" />
      <div className="x-wash pointer-events-none absolute inset-0 opacity-40" />
      {!reduce ? (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.16),transparent_64%)]"
          style={{
            left: x,
            top: y,
            x: "-50%",
            y: "-50%",
          }}
        />
      ) : null}

      <div className="relative mx-auto grid max-w-[1400px] items-center gap-12 px-6 pb-16 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:px-10 lg:pb-24 lg:pt-16">
        <div>
          <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.32em] text-charcoal/55">
            Exhibition · Brand Experience
          </p>
          <h1 className="max-w-[11ch] text-[52px] font-medium leading-[0.92] tracking-[-0.045em] text-charcoal sm:text-[72px] lg:text-[88px]">
            Where Science
            <span className="mt-1 block font-serif font-normal italic tracking-[-0.03em]">
              Takes Shape.
            </span>
          </h1>
          <p className="mt-8 max-w-md text-[17px] leading-relaxed text-charcoal/70">
            Exhibition experiences for biotech, healthcare and technology brands
            — from Asia-Pacific to the world.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#services" className="btn-primary">
              Explore Our Services
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </a>
            <a href="#contact" className="btn-ghost">
              Start a Project
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
            </a>
          </div>
          <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-silver/70 pt-8">
            {[
              ["2021", "Founded"],
              ["APAC", "Rooted"],
              ["Global", "Connected"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="font-serif text-3xl text-charcoal">{k}</dt>
                <dd className="mt-1 text-[11px] uppercase tracking-[0.22em] text-charcoal/50">
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <HeroBooth />
      </div>
    </section>
  );
}
