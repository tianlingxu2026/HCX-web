"use client";

import { motion, useReducedMotion } from "motion/react";

export type BoothScene = "content" | "space" | "onsite";

export function HeroBooth({ scene = "space" }: { scene?: BoothScene }) {
  const reduce = useReducedMotion();

  return (
    <div className={`booth-scene booth-scene-${scene}`} aria-hidden>
      <div className="booth-halo" />
      <div className="booth-hall" />
      <div className="booth-floor" />
      <div className="booth-structure">
        <div className="booth-truss" />
        <div className="booth-wall booth-wall-back">
          <div className="booth-screen">
            <div className="screen-grid" />
            <div className="screen-brand">
              <span>HC</span>
              <span className="fascia-x">X</span>
            </div>
            <p className="screen-kicker">Exhibition environment</p>
          </div>
        </div>
        <div className="booth-wall booth-wall-left" />
        <div className="booth-fascia">
          <span>HC</span>
          <span className="fascia-x">X</span>
        </div>
        <div className="booth-counter" />
        <div className="booth-plinth" />
        <div className="booth-seat a" />
        <div className="booth-seat b" />
        <div className="booth-canopy" />
        <div className="booth-lightbar" />
        <div className="booth-figure" />
      </div>
      {!reduce ? (
        <motion.div
          className="booth-scan"
          animate={{ y: ["18%", "62%", "18%"] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        />
      ) : null}
    </div>
  );
}

export type ServiceVisualKind =
  | "content"
  | "space"
  | "production"
  | "support"
  | "global";

export function ServiceVisual({ kind }: { kind: ServiceVisualKind }) {
  return (
    <div className={`service-visual service-visual-${kind}`}>
      <div className="service-visual-floor" />
      <div className="service-visual-mass a" />
      <div className="service-visual-mass b" />
      <div className="service-visual-accent" />
    </div>
  );
}

export function NetworkVisual() {
  const reduce = useReducedMotion();

  return (
    <div className="network" aria-hidden>
      <div className="network-core" />
      <svg viewBox="0 0 480 480" className="h-full w-full">
        <defs>
          <linearGradient id="orbit" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#C7CBD4" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        {[
          { rx: 168, ry: 72, rot: -18 },
          { rx: 150, ry: 58, rot: 28 },
          { rx: 118, ry: 118, rot: 0 },
        ].map((orbit) => (
          <ellipse
            key={`${orbit.rx}-${orbit.rot}`}
            cx="240"
            cy="240"
            rx={orbit.rx}
            ry={orbit.ry}
            fill="none"
            stroke="url(#orbit)"
            strokeWidth="1"
            transform={`rotate(${orbit.rot} 240 240)`}
          />
        ))}
        <line x1="168" y1="214" x2="312" y2="188" stroke="#60A5FA" strokeOpacity="0.35" />
        <line x1="312" y1="188" x2="286" y2="302" stroke="#C7CBD4" strokeOpacity="0.35" />
        <line x1="286" y1="302" x2="168" y2="214" stroke="#2563EB" strokeOpacity="0.28" />
        <line x1="168" y1="214" x2="198" y2="132" stroke="#C7CBD4" strokeOpacity="0.28" />
        <g>
          <Node x={168} y={214} label="Shanghai" />
          <Node x={312} y={188} label="Singapore" />
          <Node x={198} y={132} label="Europe" />
          <Node x={286} y={302} label="N. America" />
        </g>
        {!reduce ? (
          <circle r="4" fill="#60A5FA">
            <animateMotion dur="14s" repeatCount="indefinite" path="M240,122 A118,118 0 1,1 239.9,122" />
          </circle>
        ) : null}
      </svg>
    </div>
  );
}

function Node({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r="5.5" fill="#F7F8FA" />
      <circle cx={x} cy={y} r="9" fill="none" stroke="#2563EB" strokeOpacity="0.55" />
      <text
        x={x}
        y={y + 22}
        textAnchor="middle"
        fill="#C7CBD4"
        fontSize="10"
        letterSpacing="0.16em"
      >
        {label.toUpperCase()}
      </text>
    </g>
  );
}
