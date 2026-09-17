"use client";

import { useState } from "react";
import { Reveal } from "./reveal";
import { ServiceVisual } from "./visuals";

const services = [
  {
    index: "01",
    title: "Content & Localization",
    descriptor: "Brochures · Bilingual Content · Collateral",
    copy: "Exhibition brochures, bilingual materials, Chinese localization and event collateral — adapted for local audiences without losing the original brand.",
    visual: "content" as const,
  },
  {
    index: "02",
    title: "Exhibition Design & Build",
    descriptor: "Custom · Modular · Compact Booths",
    copy: "From compact booths to custom exhibition environments, HCX designs and delivers spaces that make brands clear, engaging and memorable.",
    visual: "space" as const,
    featured: true,
  },
  {
    index: "03",
    title: "Production & Brand Materials",
    descriptor: "Graphics · Print · Merchandise",
    copy: "Graphics, signage, print, displays and branded merchandise coordinated as part of a complete exhibition and brand system.",
    visual: "production" as const,
  },
  {
    index: "04",
    title: "Local Event Support",
    descriptor: "Guest Reception · Transport · Staffing",
    copy: "Guest reception, local transport, venue coordination and on-site staffing — supporting event delivery, not travel for its own sake.",
    visual: "support" as const,
  },
  {
    index: "05",
    title: "Global Delivery",
    descriptor: "Cross-border Coordination · Local Execution",
    copy: "International coordination, supplier management and local execution — one partner across markets, with a consistent delivery standard.",
    visual: "global" as const,
  },
];

export function ServicesSection() {
  const [active, setActive] = useState(1);

  return (
    <section id="services" className="relative bg-offwhite py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <Reveal>
          <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-charcoal/50">
            Services
          </p>
          <h2 className="mt-4 max-w-[12ch] text-4xl font-medium tracking-[-0.04em] text-charcoal lg:text-5xl">
            From Content to On-site.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-charcoal/65">
            One partner for the content, space, production and local execution
            behind exhibitions and events.
          </p>
        </Reveal>

        <div className="mt-16 grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            {services.map((service, i) => {
              const isActive = active === i;
              return (
                <article
                  key={service.title}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  tabIndex={0}
                  className={`group cursor-default border-t border-silver/70 py-8 outline-none last:border-b transition-colors focus-visible:bg-white lg:py-10 ${
                    isActive ? "border-t-hcx/50" : ""
                  }`}
                >
                  <div className="flex items-baseline gap-5">
                    <span
                      className={`font-mono text-[11px] tracking-[0.2em] transition-colors ${
                        isActive ? "text-hcx" : "text-charcoal/35"
                      }`}
                    >
                      {service.index}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3
                        className={`tracking-[-0.03em] text-charcoal transition-colors ${
                          service.featured
                            ? "text-[28px] font-medium lg:text-[32px]"
                            : "text-2xl font-medium"
                        }`}
                      >
                        {service.title}
                      </h3>
                      <p className="mt-2 text-[13px] tracking-[0.02em] text-charcoal/50">
                        {service.descriptor}
                      </p>
                      <p
                        className={`mt-4 max-w-lg text-[15px] leading-relaxed transition-opacity ${
                          isActive ? "text-charcoal/70" : "text-charcoal/55"
                        }`}
                      >
                        {service.copy}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
            <p className="mt-10 max-w-lg text-lg tracking-[-0.02em] text-charcoal">
              One team. One point of contact. From brief to on-site delivery.
            </p>
          </div>

          <div className="sticky top-28 hidden lg:block" aria-hidden>
            <div className="relative aspect-[4/5] overflow-hidden border border-silver/70 bg-white">
              {services.map((service, i) => (
                <div
                  key={service.title}
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    active === i ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <ServiceVisual kind={service.visual} />
                </div>
              ))}
            </div>
            <p className="mt-4 font-mono text-[11px] tracking-[0.18em] text-charcoal/40">
              {services[active].index} — {services[active].title}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
