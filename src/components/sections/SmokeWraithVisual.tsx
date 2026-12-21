"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const smokeMotes = [
  { cx: 82, cy: 175, r: 1.5, delay: 0, dur: 4.2, dx: -8 },
  { cx: 88, cy: 160, r: 1.2, delay: 1.1, dur: 4.8, dx: 6 },
  { cx: 76, cy: 142, r: 1.8, delay: 2.2, dur: 5.2, dx: -10 },
  { cx: 84, cy: 122, r: 1.3, delay: 0.7, dur: 4.6, dx: 7 },
];

export function SmokeWraithVisual() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <aside
      aria-label="SMOKEWRAITH portrait visual"
      className="relative"
    >
      <motion.div
        data-spotlight=""
        initial={prefersReducedMotion ? false : { opacity: 0, y: 22, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: EASE_OUT }}
        className="relative overflow-hidden rounded-2xl border border-border bg-surface p-2.5 shadow-2xl sm:p-3"
      >
        <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-[#292C30] bg-[#141619]">
          {/* Deep charcoal + subtle amber ambient lighting base */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_32%_46%,#2C251C_0%,#141619_55%,#0B0C0E_100%)]"
          />

          {/* Portrait re-themed to refined charcoal monochrome with soft amber rim light */}
          <div
            className={
              prefersReducedMotion
                ? "relative h-full w-full"
                : "animate-subtle-float relative h-full w-full"
            }
          >
            <Image
              src="/images/hero/smokewraith.jpg"
              alt="SMOKEWRAITH side-profile portrait with glasses and rising smoke"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 460px"
              className="object-cover opacity-95 mix-blend-multiply [filter:grayscale(0.92)_contrast(1.2)_brightness(0.95)]"
            />
            {/* Soft champagne rim-light accent layer */}
            <Image
              src="/images/hero/smokewraith.jpg"
              alt=""
              aria-hidden="true"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 460px"
              className="pointer-events-none object-cover opacity-26 mix-blend-screen [filter:grayscale(0.9)_sepia(0.24)_contrast(1.32)_brightness(0.7)]"
            />
          </div>

          {/* Animated rising smoke & restrained champagne ember aligned to cigarette tip */}
          <svg
            viewBox="0 0 460 460"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient
                id="sw-wisp"
                x1="84"
                y1="178"
                x2="66"
                y2="16"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#D6A65D" stopOpacity="0.72" />
                <stop offset="48%" stopColor="#A3A6AA" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#F2F0EB" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="sw-tip-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#F2DFBA" stopOpacity="0.95" />
                <stop offset="50%" stopColor="#D6A65D" stopOpacity="0.52" />
                <stop offset="100%" stopColor="#A87945" stopOpacity="0" />
              </radialGradient>
            </defs>

            <g className={prefersReducedMotion ? undefined : "animate-smoke-sway"}>
              <path
                d="M84 176 C68 152, 98 128, 76 96 C58 70, 90 44, 68 12"
                stroke="url(#sw-wisp)"
                strokeWidth="2"
                strokeLinecap="round"
                className={prefersReducedMotion ? undefined : "animate-smoke-flow"}
              />
              <path
                d="M85 176 C96 150, 62 126, 86 92 C104 66, 70 42, 84 10"
                stroke="url(#sw-wisp)"
                strokeWidth="1.4"
                strokeLinecap="round"
                className={
                  prefersReducedMotion ? undefined : "animate-smoke-flow-slow"
                }
              />
            </g>

            {!prefersReducedMotion &&
              smokeMotes.map((mote, i) => (
                <motion.circle
                  key={i}
                  cx={mote.cx}
                  cy={mote.cy}
                  r={mote.r}
                  fill="#D6A65D"
                  initial={{ opacity: 0, y: 0, x: 0 }}
                  animate={{
                    opacity: [0, 0.7, 0.3, 0],
                    y: [-4, -45, -90, -125],
                    x: [0, mote.dx, -mote.dx * 0.5, mote.dx * 0.6],
                  }}
                  transition={{
                    duration: mote.dur,
                    delay: mote.delay,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                />
              ))}

            <circle
              cx="84"
              cy="178"
              r="7"
              fill="url(#sw-tip-glow)"
              className={prefersReducedMotion ? undefined : "animate-ember-pulse"}
            />
          </svg>

          {/* Edge vignette to blend seamlessly into dark-navy frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_54%,rgba(11,12,14,0.74)_100%),linear-gradient(to_top,rgba(11,12,14,0.9)_0%,transparent_26%)]"
          />

          {/* Minimal label strip */}
          <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-lg border border-border/70 bg-background/75 px-3 py-2 backdrop-blur-md">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-blue">
              SMOKEWRAITH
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
