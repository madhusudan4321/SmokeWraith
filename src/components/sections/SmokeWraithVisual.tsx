"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const smokeMotes = [
  { cx: 74, cy: 206, r: 1.6, delay: 0, dur: 4.4, dx: -10 },
  { cx: 82, cy: 194, r: 1.2, delay: 1.1, dur: 5.0, dx: 7 },
  { cx: 68, cy: 176, r: 2.0, delay: 2.2, dur: 5.6, dx: -12 },
  { cx: 78, cy: 152, r: 1.3, delay: 0.7, dur: 4.8, dx: 9 },
  { cx: 66, cy: 132, r: 1.8, delay: 3.1, dur: 5.4, dx: -8 },
];

export function SmokeWraithVisual() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <aside
      aria-label="Animated SMOKEWRAITH portrait illustration"
      className="relative"
    >
      <div
        data-spotlight=""
        className="relative overflow-hidden rounded-2xl border border-border bg-surface/90 p-3 shadow-2xl sm:p-4"
      >
        {/* Subtle atmospheric dark-navy blue backdrop glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_35%_42%,rgba(59,130,246,0.16),transparent_60%),radial-gradient(circle_at_78%_75%,rgba(96,165,250,0.08),transparent_55%)]"
        />

        <div className="relative aspect-[460/490] w-full overflow-hidden rounded-xl border border-border/70 bg-[#060b17]">
          <svg
            viewBox="0 0 460 490"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Stylized dark-navy anime side-profile illustration with glasses and rising smoke"
            className="h-full w-full"
          >
            <defs>
              {/* Soft background radial */}
              <radialGradient id="sw-bg-glow" cx="38%" cy="44%" r="62%">
                <stop offset="0%" stopColor="#122143" stopOpacity="0.85" />
                <stop offset="55%" stopColor="#081022" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#050914" stopOpacity="1" />
              </radialGradient>

              {/* Cool steel skin shading */}
              <linearGradient id="sw-skin" x1="115" y1="145" x2="275" y2="330" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#26385c" />
                <stop offset="48%" stopColor="#192745" />
                <stop offset="100%" stopColor="#0f182e" />
              </linearGradient>

              {/* Rim-light accent gradient */}
              <linearGradient id="sw-rim" x1="110" y1="120" x2="210" y2="410" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#93c5fd" />
                <stop offset="50%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#1d4ed8" />
              </linearGradient>

              {/* Hair fill */}
              <linearGradient id="sw-hair" x1="170" y1="35" x2="395" y2="285" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#101b36" />
                <stop offset="60%" stopColor="#091022" />
                <stop offset="100%" stopColor="#050914" />
              </linearGradient>

              {/* Smoke gradient */}
              <linearGradient id="sw-smoke-grad" x1="78" y1="224" x2="62" y2="18" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.85" />
                <stop offset="45%" stopColor="#60a5fa" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0" />
              </linearGradient>

              {/* Ember radial */}
              <radialGradient id="sw-ember" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#bfdbfe" stopOpacity="1" />
                <stop offset="45%" stopColor="#3b82f6" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
              </radialGradient>

              <clipPath id="sw-lens-clip">
                <ellipse
                  cx="176"
                  cy="161"
                  rx="16"
                  ry="20"
                  transform="rotate(-8 176 161)"
                />
              </clipPath>

              <filter id="sw-soft-blur" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="5" />
              </filter>
            </defs>

            {/* Background canvas */}
            <rect width="460" height="490" fill="url(#sw-bg-glow)" />

            {/* Subtle architectural grid lines */}
            <g stroke="#1a2744" strokeWidth="0.75" opacity="0.45">
              <line x1="0" y1="120" x2="460" y2="120" />
              <line x1="0" y1="245" x2="460" y2="245" />
              <line x1="0" y1="370" x2="460" y2="370" />
              <line x1="120" y1="0" x2="120" y2="490" />
              <line x1="240" y1="0" x2="240" y2="490" />
              <line x1="360" y1="0" x2="360" y2="490" />
            </g>

            {/* Rising ambient smoke plume (soft blur layer) */}
            <g className={prefersReducedMotion ? undefined : "animate-smoke-sway"}>
              <path
                d="M76 220 C56 188, 96 154, 68 118 C46 88, 86 58, 60 16"
                stroke="#3b82f6"
                strokeWidth="12"
                strokeLinecap="round"
                opacity="0.14"
                filter="url(#sw-soft-blur)"
              />

              {/* Primary flowing smoke wisps */}
              <path
                d="M77 222 C58 192, 96 164, 70 128 C48 98, 84 68, 64 24"
                stroke="url(#sw-smoke-grad)"
                strokeWidth="2.2"
                strokeLinecap="round"
                className={prefersReducedMotion ? undefined : "animate-smoke-flow"}
              />
              <path
                d="M78 222 C94 190, 52 162, 82 124 C102 96, 62 64, 80 20"
                stroke="url(#sw-smoke-grad)"
                strokeWidth="1.5"
                strokeLinecap="round"
                className={
                  prefersReducedMotion ? undefined : "animate-smoke-flow-slow"
                }
              />
              <path
                d="M76 221 C64 202, 72 184, 62 162 C52 140, 74 114, 58 82"
                stroke="#bfdbfe"
                strokeOpacity="0.45"
                strokeWidth="1.1"
                strokeLinecap="round"
                className={prefersReducedMotion ? undefined : "animate-smoke-flow"}
              />
            </g>

            {/* Floating smoke motes */}
            {!prefersReducedMotion &&
              smokeMotes.map((mote, i) => (
                <motion.circle
                  key={i}
                  cx={mote.cx}
                  cy={mote.cy}
                  r={mote.r}
                  fill="#93c5fd"
                  initial={{ opacity: 0, y: 0, x: 0 }}
                  animate={{
                    opacity: [0, 0.7, 0.35, 0],
                    y: [-4, -55, -110, -150],
                    x: [0, mote.dx, -mote.dx * 0.5, mote.dx * 0.7],
                  }}
                  transition={{
                    duration: mote.dur,
                    delay: mote.delay,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                />
              ))}

            {/* Animated silhouette group */}
            <motion.g
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE_OUT }}
            >
              {/* Shirt & Shoulder */}
              <path
                d="M214 338 C206 368, 200 422, 198 490 L432 490 C428 424, 396 362, 344 332 L308 318 C278 334, 240 342, 214 338 Z"
                fill="#091124"
                stroke="#3b82f6"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
              {/* Shirt rim highlight & fold lines */}
              <path
                d="M215 344 C228 362, 260 368, 294 358 C312 352, 326 340, 336 328"
                stroke="#60a5fa"
                strokeWidth="1.8"
                strokeLinecap="round"
                opacity="0.8"
              />
              <path
                d="M254 396 C268 424, 282 454, 292 490"
                stroke="#1e3a6e"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M332 372 C356 404, 376 446, 388 490"
                stroke="#1e3a6e"
                strokeWidth="1.6"
                strokeLinecap="round"
              />

              {/* Neck & Face/Jaw base shape */}
              <path
                d="M164 114 C158 128, 152 142, 151 152 C144 166, 132 182, 126 192 C123 197, 130 202, 141 204 C139 208, 138 213, 143 216 C140 220, 141 226, 147 228 C147 236, 150 245, 160 247 C171 249, 184 246, 194 242 L182 324 C180 340, 200 358, 232 358 C274 358, 314 332, 324 316 C306 292, 290 256, 292 222 C295 190, 298 148, 282 122 C258 84, 192 78, 164 114 Z"
                fill="url(#sw-skin)"
              />

              {/* Cool rim highlight along nose, lips, chin, throat */}
              <motion.path
                d="M164 114 C158 128, 152 142, 151 152 C144 166, 132 182, 126 192 C123 197, 130 202, 141 204 C139 208, 138 213, 143 216 C140 220, 141 226, 147 228 C147 236, 150 245, 160 247 C173 249, 198 242, 224 226 C238 218, 248 206, 254 196"
                stroke="url(#sw-rim)"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={
                  prefersReducedMotion
                    ? false
                    : { pathLength: 0, opacity: 0.2 }
                }
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.15, ease: EASE_OUT }}
              />

              {/* Cheek & neck shadow contour + blue rim */}
              <path
                d="M196 244 C192 272, 186 300, 184 328"
                stroke="#60a5fa"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
              <path
                d="M208 248 C206 266, 214 278, 228 286"
                stroke="#3b82f6"
                strokeOpacity="0.65"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path
                d="M214 176 C224 186, 222 204, 206 212"
                stroke="#60a5fa"
                strokeOpacity="0.45"
                strokeWidth="1.4"
                strokeLinecap="round"
              />

              {/* Subtle stubble hatching along jaw & chin */}
              <g stroke="#93c5fd" strokeOpacity="0.55" strokeWidth="1" strokeLinecap="round">
                <line x1="154" y1="238" x2="152" y2="244" />
                <line x1="160" y1="240" x2="158" y2="246" />
                <line x1="167" y1="240" x2="165" y2="246" />
                <line x1="175" y1="239" x2="173" y2="245" />
                <line x1="183" y1="236" x2="181" y2="242" />
                <line x1="191" y1="233" x2="189" y2="239" />
                <line x1="199" y1="229" x2="198" y2="235" />
                <line x1="208" y1="225" x2="207" y2="231" />
                <line x1="146" y1="201" x2="144" y2="205" />
                <line x1="151" y1="202" x2="149" y2="206" />
              </g>

              {/* Eye & Eyebrow */}
              <path
                d="M156 149 C165 145, 178 146, 186 151"
                stroke="#060b17"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d="M158 159 C166 157, 175 159, 180 163"
                stroke="#060b17"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <circle cx="166" cy="161" r="2.2" fill="#93c5fd" opacity="0.85" />

              {/* Ear detail */}
              <path
                d="M256 174 C264 166, 278 168, 280 182 C282 196, 272 212, 260 212 C254 212, 250 206, 252 198"
                fill="#182745"
                stroke="#60a5fa"
                strokeOpacity="0.65"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M262 182 C268 180, 271 186, 268 194 C266 198, 261 198, 260 194"
                stroke="#3b82f6"
                strokeOpacity="0.7"
                strokeWidth="1.3"
                strokeLinecap="round"
              />

              {/* Round Wire-Frame Glasses + Animated Glint */}
              <g>
                <ellipse
                  cx="176"
                  cy="161"
                  rx="16"
                  ry="20"
                  transform="rotate(-8 176 161)"
                  fill="rgba(59, 130, 246, 0.08)"
                  stroke="#bfdbfe"
                  strokeWidth="2"
                />
                {/* Sweeping reflection inside lens */}
                <g clipPath="url(#sw-lens-clip)">
                  <rect
                    x="166"
                    y="134"
                    width="10"
                    height="58"
                    fill="rgba(191, 219, 254, 0.4)"
                    className={
                      prefersReducedMotion ? undefined : "animate-lens-glint"
                    }
                  />
                </g>
                {/* Bridge & Temple arm */}
                <path
                  d="M160 158 C154 156, 150 158, 148 162"
                  stroke="#bfdbfe"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M192 158 L260 174"
                  stroke="#93c5fd"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </g>

              {/* Messy Tousled Dark-Navy Hair */}
              <motion.path
                d="M154 134 C144 120, 148 96, 166 84 C172 64, 202 44, 236 42 C264 32, 304 38, 330 60 C358 64, 384 86, 392 114 C408 134, 412 168, 396 196 C408 214, 404 242, 384 256 C392 272, 378 294, 354 294 C362 308, 344 326, 316 322 C304 300, 294 272, 292 238 C286 228, 282 214, 278 198 C282 178, 276 160, 260 162 C248 164, 240 176, 234 188 C230 164, 224 140, 204 128 C194 142, 180 152, 166 154 C168 144, 164 136, 154 134 Z"
                fill="url(#sw-hair)"
                stroke="#60a5fa"
                strokeOpacity="0.6"
                strokeWidth="1.6"
                strokeLinejoin="round"
                initial={
                  prefersReducedMotion
                    ? false
                    : { pathLength: 0.2, opacity: 0.7 }
                }
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.35, delay: 0.1, ease: EASE_OUT }}
              />

              {/* Expressive Hair Strands & Locks */}
              <g stroke="#3b82f6" strokeLinecap="round" fill="none">
                <path
                  d="M214 54 C244 48, 286 58, 312 86"
                  strokeOpacity="0.65"
                  strokeWidth="1.5"
                />
                <path
                  d="M276 58 C318 62, 356 90, 372 134"
                  strokeOpacity="0.55"
                  strokeWidth="1.4"
                />
                <path
                  d="M174 88 C166 106, 166 128, 174 144"
                  strokeOpacity="0.7"
                  strokeWidth="1.3"
                />
                <path
                  d="M196 82 C192 106, 198 128, 212 146"
                  strokeOpacity="0.55"
                  strokeWidth="1.2"
                />
                <path
                  d="M360 228 C374 248, 370 272, 348 286"
                  strokeOpacity="0.6"
                  strokeWidth="1.3"
                />
                <path
                  d="M388 158 C406 168, 412 188, 400 206"
                  strokeOpacity="0.55"
                  strokeWidth="1.3"
                />
                <path
                  d="M150 116 C138 126, 136 140, 144 150"
                  strokeOpacity="0.75"
                  strokeWidth="1.3"
                />
              </g>

              {/* Cigarette */}
              <g>
                <line
                  x1="78"
                  y1="224"
                  x2="142"
                  y2="212"
                  stroke="#e2e8f0"
                  strokeWidth="4.6"
                  strokeLinecap="round"
                />
                {/* Filter tip */}
                <line
                  x1="126"
                  y1="215"
                  x2="142"
                  y2="212"
                  stroke="#64748b"
                  strokeWidth="4.6"
                  strokeLinecap="round"
                />
                {/* Pulsing blue-glow ember tip */}
                <circle
                  cx="77"
                  cy="224"
                  r="8"
                  fill="url(#sw-ember)"
                  className={
                    prefersReducedMotion ? undefined : "animate-ember-pulse"
                  }
                />
                <circle
                  cx="77"
                  cy="224"
                  r="2.4"
                  fill="#93c5fd"
                  className={
                    prefersReducedMotion ? undefined : "animate-ember-pulse"
                  }
                />
              </g>

              {/* Hand & Forearm holding cigarette */}
              <g>
                <path
                  d="M52 490 L82 340 C78 320, 74 294, 78 274 C82 254, 96 232, 108 220 C114 214, 122 216, 120 224 C118 232, 110 246, 108 258 L124 236 C130 228, 138 232, 136 242 C134 252, 126 266, 122 278 C130 272, 140 274, 142 284 C144 296, 134 318, 126 334 L140 314 C146 306, 156 310, 154 322 C152 342, 138 368, 126 390 L114 490 Z"
                  fill="url(#sw-skin)"
                  stroke="url(#sw-rim)"
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                />
                {/* Hand knuckle & tendon ink lines */}
                <g stroke="#60a5fa" strokeOpacity="0.6" strokeWidth="1.2" strokeLinecap="round">
                  <path d="M98 258 C100 274, 98 294, 94 316" />
                  <path d="M114 276 C114 296, 110 318, 104 342" />
                  <path d="M90 364 C86 402, 80 444, 74 490" />
                </g>
              </g>
            </motion.g>

            {/* Bottom fade so artwork melts into dark-navy frame */}
            <rect
              x="0"
              y="430"
              width="460"
              height="60"
              fill="url(#sw-bottom-fade)"
              opacity="0.9"
            />
            <defs>
              <linearGradient id="sw-bottom-fade" x1="0" y1="430" x2="0" y2="490" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#060b17" stopOpacity="0" />
                <stop offset="100%" stopColor="#060b17" stopOpacity="0.95" />
              </linearGradient>
            </defs>
          </svg>

          {/* Subtle minimal status strip at bottom-left */}
          <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-lg border border-border/70 bg-background/75 px-3 py-2 backdrop-blur-md">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-blue">
              SMOKEWRAITH
            </span>
            <span className="font-mono text-[11px] text-muted-foreground">
              Full-Stack Engineer
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
