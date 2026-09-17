"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useRef, useState, type MouseEvent } from "react";
import { HeroBooth } from "./visuals";

const previews = [
  {
    index: "01",
    title: "Content",
    detail: "Localization & Collateral",
    scene: "content" as const,
  },
  {
    index: "02",
    title: "Space",
    detail: "Design & Build",
    scene: "space" as const,
  },
  {
    index: "03",
    title: "On-site",
    detail: "Production · Local Support · Delivery",
    scene: "onsite" as const,
  },
];

export function HeroSection() {
  const reduce = useReducedMotion();
  const frame = useRef<HTMLElement>(null);
  const glowX = useMotionValue(720);
  const glowY = useMotionValue(220);
  const x = useSpring(glowX, { stiffness: 50, damping: 20 });
  const y = useSpring(glowY, { stiffness: 50, damping: 20 });
  const [active, setActive] = useState(1);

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
          className="pointer-events-none absolute h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.12),transparent_64%)]"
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
            Exhibition · Booth · Congress · Event
          </p>
          <h1 className="max-w-[12ch] text-[44px] font-medium leading-[0.94] tracking-[-0.045em] text-charcoal sm:text-[64px] lg:text-[84px]">
            From Content
            <span className="mt-1 block">to On-site.</span>
          </h1>
          <p className="mt-5 text-[22px] font-normal tracking-[-0.03em] text-charcoal/55 italic sm:text-[26px]">
            Where Science Takes Shape.
          </p>
          <p className="mt-7 max-w-md text-[17px] leading-relaxed text-charcoal/70">
            We design and build exhibition spaces and event environments — from
            content and localization through spatial design to on-site delivery.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn-primary">
              View Our Work
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </a>
            <a href="#contact" className="btn-ghost">
              Start a Project
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
            </a>
          </div>
          <div className="mt-14 border-t border-silver/70 pt-8">
            <p className="mb-5 text-[11px] uppercase tracking-[0.22em] text-charcoal/40">
              Content → Space → On-site
            </p>
            <div className="grid max-w-xl gap-2 sm:grid-cols-3">
              {previews.map((item, index) => {
                const isActive = active === index;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onMouseEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    onClick={() => setActive(index)}
                    className={`border-l px-3 py-1 text-left transition-colors ${
                      isActive
                        ? "border-hcx"
                        : "border-silver/70 hover:border-hcx/60"
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] tracking-[0.2em] ${
                        isActive ? "text-hcx" : "text-charcoal/40"
                      }`}
                    >
                      {item.index}
                    </span>
                    <span className="mt-1 block text-[13px] font-medium uppercase tracking-[0.14em] text-charcoal">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-[12px] leading-snug text-charcoal/55">
                      {item.detail}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        <HeroBooth scene={previews[active].scene} />
      </div>
    </section>
  );
}
