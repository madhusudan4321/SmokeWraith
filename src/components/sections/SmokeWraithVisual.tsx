"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const ambientParticles = [
  { cx: 118, cy: 140, r: 2, delay: 0, dur: 4.8 },
  { cx: 342, cy: 126, r: 1.8, delay: 1.2, dur: 5.2 },
  { cx: 96, cy: 292, r: 1.6, delay: 2.1, dur: 5.6 },
  { cx: 356, cy: 288, r: 2.1, delay: 0.6, dur: 4.9 },
  { cx: 230, cy: 84, r: 1.5, delay: 1.8, dur: 5.4 },
  { cx: 168, cy: 338, r: 1.7, delay: 2.9, dur: 5.1 },
];

export function SmokeWraithVisual() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <aside aria-label="Madhusudan.dev animated visual" className="relative">
      <motion.div
        data-spotlight=""
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: EASE_OUT }}
        className="relative overflow-hidden rounded-2xl border border-border bg-surface p-2.5 shadow-2xl sm:p-3"
      >
        <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-[#292C30] bg-[#141619]">
          {/* Subtle charcoal depth + restrained amber ambient glow */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(214,166,93,0.12)_0%,rgba(168,121,69,0.04)_34%,#141619_68%,#0B0C0E_100%)]"
          />

          {/* Subtle architectural dot grid */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-25 [background-image:radial-gradient(rgba(242,240,235,0.22)_1px,transparent_1px)] [background-size:24px_24px]"
          />

          {/* Orbital Geometric Core Animation */}
          <svg
            viewBox="0 0 460 460"
            fill="none"
            aria-hidden="true"
            className="relative h-full w-full"
          >
            <defs>
              <radialGradient id="core-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#D6A65D" stopOpacity="0.28" />
                <stop offset="55%" stopColor="#A87945" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#0B0C0E" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="ring-gold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#D6A65D" stopOpacity="0.7" />
                <stop offset="50%" stopColor="#A87945" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#D6A65D" stopOpacity="0.55" />
              </linearGradient>
              <linearGradient id="ring-silver" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F2F0EB" stopOpacity="0.32" />
                <stop offset="50%" stopColor="#292C30" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#A3A6AA" stopOpacity="0.28" />
              </linearGradient>
            </defs>

            {/* Ambient center glow */}
            <motion.circle
              cx="230"
              cy="214"
              r="116"
              fill="url(#core-glow)"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }
              }
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "230px 214px" }}
            />

            {/* Outer dashed hairline ring */}
            <motion.g
              animate={prefersReducedMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
              style={{ transformOrigin: "230px 214px" }}
            >
              <circle
                cx="230"
                cy="214"
                r="160"
                stroke="url(#ring-silver)"
                strokeWidth="1"
                strokeDasharray="4 10"
              />
              <circle cx="230" cy="54" r="3.5" fill="#A3A6AA" opacity="0.6" />
              <circle cx="390" cy="214" r="2.5" fill="#D6A65D" opacity="0.75" />
            </motion.g>

            {/* Primary champagne-gold orbital ring */}
            <motion.g
              animate={prefersReducedMotion ? undefined : { rotate: -360 }}
              transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
              style={{ transformOrigin: "230px 214px" }}
            >
              <circle
                cx="230"
                cy="214"
                r="122"
                stroke="url(#ring-gold)"
                strokeWidth="1.25"
                strokeDasharray="190 70 40 80"
                strokeLinecap="round"
              />
              <circle cx="230" cy="92" r="5" fill="#D6A65D" />
              <circle cx="230" cy="92" r="10" fill="#D6A65D" fillOpacity="0.18" />
              <circle cx="230" cy="336" r="3.5" fill="#A87945" />
            </motion.g>

            {/* Inner tilted elliptical orbit */}
            <motion.g
              animate={prefersReducedMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              style={{ transformOrigin: "230px 214px" }}
            >
              <ellipse
                cx="230"
                cy="214"
                rx="96"
                ry="54"
                transform="rotate(-28 230 214)"
                stroke="#D6A65D"
                strokeOpacity="0.38"
                strokeWidth="1"
              />
              <ellipse
                cx="230"
                cy="214"
                rx="96"
                ry="54"
                transform="rotate(32 230 214)"
                stroke="#A3A6AA"
                strokeOpacity="0.24"
                strokeWidth="1"
              />
            </motion.g>

            {/* Center diamond/rounded square medallion */}
            <motion.g
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: [0, -5, 0] }
              }
              transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <rect
                x="184"
                y="168"
                width="92"
                height="92"
                rx="22"
                fill="#1B1E22"
                fillOpacity="0.92"
                stroke="#D6A65D"
                strokeOpacity="0.45"
                strokeWidth="1.25"
              />
              <rect
                x="192"
                y="176"
                width="76"
                height="76"
                rx="16"
                fill="#141619"
                stroke="#292C30"
                strokeWidth="1"
              />
              <text
                x="230"
                y="222"
                textAnchor="middle"
                fill="#F2F0EB"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
                fontSize="24"
                fontWeight="600"
                letterSpacing="-0.03em"
              >
                <tspan fill="#A87945">&lt;</tspan>
                <tspan fill="#D6A65D">/</tspan>
                <tspan fill="#A87945">&gt;</tspan>
              </text>
            </motion.g>

            {/* Soft floating ambient motes */}
            {ambientParticles.map((p, i) => (
              <motion.circle
                key={i}
                cx={p.cx}
                cy={p.cy}
                r={p.r}
                fill={i % 2 === 0 ? "#D6A65D" : "#F2F0EB"}
                initial={{ opacity: 0.15 }}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        opacity: [0.15, 0.72, 0.15],
                        y: [0, -14, 0],
                      }
                }
                transition={{
                  duration: p.dur,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </svg>

          {/* Subtle bottom vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B0C0E]/90 to-transparent"
          />

          {/* Minimal label strip */}
          <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-lg border border-border/70 bg-background/75 px-3 py-2 backdrop-blur-md">
            <span className="font-mono text-[11px] tracking-[0.04em] text-foreground">
              <span className="text-bronze">&lt;</span>
              Madhusudan
              <span className="text-primary">.dev</span>
              <span className="text-bronze">/&gt;</span>
            </span>
            <span className="font-mono text-[11px] text-muted-foreground">
              Full-Stack Engineer
            </span>
          </div>
        </div>
      </motion.div>
    </aside>
  );
}
