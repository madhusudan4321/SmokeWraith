"use client";

import * as React from "react";

interface BootLine {
  id: string;
  cmd?: string;
  output: string;
  tone: "meta" | "ok" | "dim" | "warn";
}

const BOOT_LINES: BootLine[] = [
  {
    id: "session",
    output: "✦ madhusudan@dev · x86_64 · utf-8 · tz asia/kolkata",
    tone: "meta",
  },
  {
    id: "whoami",
    cmd: "whoami",
    output: "✓ <Madhusudan.dev/> · full-stack developer & software engineer",
    tone: "ok",
  },
  {
    id: "motto",
    cmd: "cat /etc/motto",
    output: "· silent as smoke. invisible as death",
    tone: "dim",
  },
  {
    id: "tests",
    cmd: "npm run test -- --silent",
    output: "✓ 42 passed · 0 failed · systems nominal",
    tone: "ok",
  },
  {
    id: "db",
    cmd: 'psql portfolio -c "\\dt"',
    output: "· projects · skills · services · 3 relations up",
    tone: "dim",
  },
  {
    id: "git",
    cmd: "git status -sb",
    output: "· ## main…origin/main · working tree clean",
    tone: "dim",
  },
  {
    id: "deps",
    cmd: "pnpm list --depth=0",
    output: "✓ resolved stack · next 16 · react 19 · express · mongodb",
    tone: "ok",
  },
  {
    id: "boot",
    cmd: "./boot --portfolio --env=prod",
    output: "✓ routes 6/6 · fonts 2/2 · katana sharpened",
    tone: "ok",
  },
  {
    id: "build",
    cmd: "build interface --prod",
    output: "! compiling … 62%",
    tone: "warn",
  },
  {
    id: "hydrate",
    cmd: "hydrate components",
    output: "· waiting on chunk 149",
    tone: "dim",
  },
];

const SHARD_VECTORS = Array.from({ length: 22 }, (_, i) => {
  const spread = ((i % 2 === 0 ? -1 : 1) * (18 + ((i * 37) % 44))) as number;
  const fall = 22 + ((i * 29) % 48);
  const rot = (i % 2 === 0 ? -1 : 1) * (140 + ((i * 67) % 320));
  const scale = 0.65 + ((i * 19) % 60) / 100;
  const w = 10 + ((i * 7) % 14);
  const h = 12 + ((i * 11) % 16);
  return { id: i, x: spread, y: fall, rot, scale, w, h };
});

function KatanaSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 360"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id="intro-blade-steel"
          x1="54"
          y1="108"
          x2="66"
          y2="108"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="32%" stopColor="#e2e8f0" />
          <stop offset="68%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#525d6d" />
        </linearGradient>
        <linearGradient
          id="intro-blade-vert"
          x1="60"
          y1="106"
          x2="60"
          y2="340"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#f8fafc" stopOpacity="0.95" />
          <stop offset="75%" stopColor="#cbd5e1" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.98" />
        </linearGradient>
        <linearGradient
          id="intro-tsuka-dark"
          x1="55"
          y1="6"
          x2="65"
          y2="94"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#14171c" />
          <stop offset="100%" stopColor="#090b0e" />
        </linearGradient>
      </defs>

      <g>
        {/* Flowing crimson sageo cord curving from tsuba */}
        <path
          d="M54 94 C34 90, 24 72, 20 42"
          stroke="#b92533"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M54 94 C34 90, 24 72, 20 42"
          stroke="#e14b58"
          strokeOpacity="0.45"
          strokeWidth="0.9"
          strokeLinecap="round"
        />

        {/* Kashira pommel cap */}
        <rect x="54.5" y="4" width="11" height="4.5" rx="1.5" fill="#181b22" />

        {/* Tsuka handle */}
        <rect
          x="55"
          y="8"
          width="10"
          height="84"
          rx="1.5"
          fill="url(#intro-tsuka-dark)"
        />

        {/* Crimson criss-cross X ito wrap */}
        <path
          d="M55.5 13 L64.5 22 M64.5 13 L55.5 22
             M55.5 25 L64.5 34 M64.5 25 L55.5 34
             M55.5 37 L64.5 46 M64.5 37 L55.5 46
             M55.5 49 L64.5 58 M64.5 49 L55.5 58
             M55.5 61 L64.5 70 M64.5 61 L55.5 70
             M55.5 73 L64.5 82 M64.5 73 L55.5 82"
          stroke="#cf2836"
          strokeWidth="1.9"
          strokeLinecap="round"
        />

        {/* Oval crimson-rimmed tsuba guard */}
        <ellipse
          cx="60"
          cy="95"
          rx="18"
          ry="9.5"
          fill="#0c0e12"
          fillOpacity="0.92"
          stroke="#c92836"
          strokeWidth="1.8"
        />
        <ellipse
          cx="60"
          cy="95"
          rx="13.5"
          ry="6"
          stroke="#ffffff"
          strokeOpacity="0.1"
          strokeWidth="0.8"
        />

        {/* Habaki collar */}
        <rect x="55" y="99" width="10" height="7" rx="1" fill="#e2e8f0" />
        <rect x="61.5" y="99" width="3.5" height="7" fill="#94a3b8" />

        {/* Slender single-edged katana blade with asymmetrical kissaki tip */}
        <path
          d="M55.4 106 L64.2 106 L64.2 310 Q64.2 328 63.6 340 Q56.2 326 55.4 304 Z"
          fill="url(#intro-blade-steel)"
        />
        <path
          d="M55.4 106 L58.4 106 L58.4 304 Q59 324 63.6 340 Q56.2 326 55.4 304 Z"
          fill="url(#intro-blade-vert)"
        />
        {/* Crisp cutting-edge highlight */}
        <path
          d="M55.5 106 L55.5 304 Q56.3 326 63.6 340"
          stroke="#ffffff"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        {/* Shinogi ridge line */}
        <path
          d="M61.2 106 L61.2 312"
          stroke="#64748b"
          strokeOpacity="0.55"
          strokeWidth="0.85"
        />
      </g>
    </svg>
  );
}

function TerminalPanelContent({
  visibleLines,
  progress,
  showStatus,
  showWaiting,
  showTitle,
  chromeVisible,
}: {
  visibleLines: number;
  progress: number;
  showStatus: boolean;
  showWaiting: boolean;
  showTitle: boolean;
  chromeVisible: boolean;
}) {
  return (
    <div className="intro-term">
      {/* Top chrome bar */}
      <div
        className="intro-term-top"
        style={{ opacity: chromeVisible ? 0.48 : 0 }}
      >
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          <span>madhusudan.dev · portfolio</span>
        </div>
        <span>madhusudan@dev · zsh 5.9</span>
      </div>

      {/* Main terminal log body */}
      <div className="intro-term-body">
        <div className="space-y-3">
          <div
            className="intro-term-title"
            style={{
              opacity: showTitle ? 1 : 0,
              transform: showTitle ? "translateY(0)" : "translateY(6px)",
            }}
          >
            <span className="text-[#5eeaa0]">madhusudan@dev</span>
            <span className="text-[#9aa39d]">:</span>
            <span className="text-[#7db8ff]">~/portfolio</span>
            <span className="text-[#9aa39d]"> $ boot --portfolio </span>
            <span className="intro-cursor-block" aria-hidden="true" />
          </div>

          <div className="space-y-2.5">
            {BOOT_LINES.map((line, index) => {
              const shown = index < visibleLines;
              const toneClass =
                line.tone === "ok"
                  ? "text-[#7fd6a4]"
                  : line.tone === "warn"
                    ? "text-[#e0b45c]"
                    : line.tone === "meta"
                      ? "text-[#9aa39d]"
                      : "text-[#6f7a72]";

              return (
                <div
                  key={line.id}
                  className="intro-line"
                  style={{
                    opacity: shown ? 1 : 0,
                    transform: shown ? "translateY(0)" : "translateY(8px)",
                  }}
                >
                  {line.cmd ? (
                    <div className="text-[12.5px] sm:text-[13px]">
                      <span className="text-[#5eeaa0]">madhusudan@dev</span>
                      <span className="text-[#9aa39d]">:~ $ </span>
                      <span className="text-[#d2dad4]">{line.cmd}</span>
                    </div>
                  ) : null}
                  <div className={`text-[12px] sm:text-[12.5px] ${toneClass}`}>
                    {line.output}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom stalled progress + waiting spinner */}
        <div
          className="intro-term-status"
          style={{
            opacity: showStatus ? 1 : 0,
            transform: showStatus ? "translateY(0)" : "translateY(8px)",
          }}
        >
          <div className="flex items-center justify-between text-[11px] text-[#9aa39d]">
            <span>assembling experience …</span>
            <span className="font-mono text-[#5eeaa0]">{progress}%</span>
          </div>
          <div className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full origin-left rounded-full bg-gradient-to-r from-[#2f9e68] to-[#5eeaa0]"
              style={{
                transform: `scaleX(${(progress / 100).toFixed(3)})`,
                transition: "transform 160ms linear",
              }}
            />
          </div>
          <div
            className="mt-2.5 flex items-center gap-2 text-[11px] text-[#6f7a72] transition-opacity duration-300"
            style={{ opacity: showWaiting ? 1 : 0 }}
          >
            <span className="intro-spinner" aria-hidden="true" />
            <span>chunk 149/214 · fonts still in flight · hold on</span>
          </div>
        </div>
      </div>

      {/* Bottom status bar */}
      <div
        className="intro-term-bottom"
        style={{ opacity: chromeVisible ? 0.48 : 0 }}
      >
        <span>
          © &lt;Madhusudan<span className="text-[#D6A65D]">.dev</span>/&gt; · india
        </span>
        <span>zsh 5.9 · 80×24 · utf-8 · main*</span>
      </div>
    </div>
  );
}

export function IntroBootSequence() {
  const [active, setActive] = React.useState(true);
  const [chromeVisible, setChromeVisible] = React.useState(false);
  const [showTitle, setShowTitle] = React.useState(false);
  const [visibleLines, setVisibleLines] = React.useState(0);
  const [showStatus, setShowStatus] = React.useState(false);
  const [showWaiting, setShowWaiting] = React.useState(false);
  const [progress, setProgress] = React.useState(0);

  const overlayRef = React.useRef<HTMLDivElement>(null);
  const stageRef = React.useRef<HTMLDivElement>(null);
  const sealRef = React.useRef<HTMLDivElement>(null);
  const panelARef = React.useRef<HTMLDivElement>(null);
  const panelBRef = React.useRef<HTMLDivElement>(null);
  const katanaRef = React.useRef<HTMLDivElement>(null);
  const ghost1Ref = React.useRef<HTMLDivElement>(null);
  const ghost2Ref = React.useRef<HTMLDivElement>(null);
  const bladeRef = React.useRef<HTMLDivElement>(null);
  const shardsWrapRef = React.useRef<HTMLDivElement>(null);
  const finishedRef = React.useRef(false);

  const finishIntro = React.useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    document.documentElement.style.overflow = "";
    setActive(false);
  }, []);

  React.useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      const id = window.setTimeout(finishIntro, 0);
      return () => clearTimeout(id);
    }

    document.documentElement.style.overflow = "hidden";

    const timers: number[] = [];
    const animations: Animation[] = [];
    let progressRaf = 0;

    const schedule = (fn: () => void, ms: number) => {
      const id = window.setTimeout(fn, ms);
      timers.push(id);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        finishIntro();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    // Stage 1: Boot terminal UI
    schedule(() => setChromeVisible(true), 80);
    schedule(() => setShowTitle(true), 130);

    BOOT_LINES.forEach((_, idx) => {
      schedule(() => setVisibleLines(idx + 1), 240 + idx * 95);
    });

    schedule(() => setShowStatus(true), 520);
    schedule(() => setShowWaiting(true), 1450);

    // Progress bar climbs to 62%, stalls, and oscillates slightly
    const progressStart = performance.now() + 580;
    const tickProgress = (now: number) => {
      if (finishedRef.current) return;
      const elapsed = now - progressStart;
      if (elapsed < 0) {
        progressRaf = requestAnimationFrame(tickProgress);
        return;
      }
      if (elapsed <= 1250) {
        const t = elapsed / 1250;
        const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        setProgress(Math.round(eased * 62));
        progressRaf = requestAnimationFrame(tickProgress);
      } else if (elapsed <= 2150) {
        setProgress(62);
        progressRaf = requestAnimationFrame(tickProgress);
      } else if (elapsed <= 3350) {
        const pulse = Math.sin(((elapsed - 2150) / 220) * Math.PI);
        setProgress(pulse > 0 ? 62 : 59);
        progressRaf = requestAnimationFrame(tickProgress);
      }
    };
    progressRaf = requestAnimationFrame(tickProgress);

    // Stage 2: Exact smooth katana sequence with easing on each segment's START keyframe
    // (In WAAPI, a keyframe's `easing` applies to the transition TO the next keyframe.)
    schedule(() => {
      const katana = katanaRef.current;
      const ghost1 = ghost1Ref.current;
      const ghost2 = ghost2Ref.current;
      if (!katana) return;

      const anim = katana.animate(
        [
          {
            // Thrust start -> smooth decel into top hang (620ms)
            offset: 0,
            opacity: 0,
            transform: "translate3d(-50%, -64vh, 0) scale(1.06)",
            easing: "cubic-bezier(0.16, 0.9, 0.22, 1)",
          },
          {
            // Subtle breathing hover while hanging from top (inOutSine)
            offset: 0.39,
            opacity: 1,
            transform: "translate3d(-50%, -2vh, 0) scale(1)",
            easing: "cubic-bezier(0.37, 0, 0.63, 1)",
          },
          {
            // Chamber pull-up so only the steel hangs down (outQuad)
            offset: 0.54,
            opacity: 1,
            transform: "translate3d(-50%, -1.1vh, 0) scale(1)",
            easing: "cubic-bezier(0.5, 1, 0.89, 1)",
          },
          {
            // Brief poised apex hold before the slash
            offset: 0.74,
            opacity: 1,
            transform: "translate3d(-50%, -17.5vh, 0) scale(1)",
            easing: "cubic-bezier(0.37, 0, 0.63, 1)",
          },
          {
            // Accelerating plunge straight down into center (inQuad)
            offset: 0.78,
            opacity: 1,
            transform: "translate3d(-50%, -17.5vh, 0) scale(1)",
            easing: "cubic-bezier(0.11, 0, 0.5, 0)",
          },
          {
            // Impact pose: handle in middle, steel past bottom edge
            offset: 0.92,
            opacity: 1,
            transform: "translate3d(-50%, 49vh, 0) scale(1)",
            easing: "linear",
          },
          {
            offset: 1,
            opacity: 1,
            transform: "translate3d(-50%, 49vh, 0) scale(1)",
          },
        ],
        {
          duration: 1580,
          fill: "forwards",
        }
      );
      animations.push(anim);

      if (ghost1) {
        animations.push(
          ghost1.animate(
            [
              { offset: 0, opacity: 0.42, easing: "cubic-bezier(0.16, 0.9, 0.22, 1)" },
              { offset: 0.36, opacity: 0, easing: "linear" },
              { offset: 0.78, opacity: 0, easing: "cubic-bezier(0.11, 0, 0.5, 0)" },
              { offset: 0.86, opacity: 0.38, easing: "ease-out" },
              { offset: 0.94, opacity: 0 },
              { offset: 1, opacity: 0 },
            ],
            { duration: 1580, fill: "forwards" }
          )
        );
      }

      if (ghost2) {
        animations.push(
          ghost2.animate(
            [
              { offset: 0, opacity: 0.24, easing: "cubic-bezier(0.16, 0.9, 0.22, 1)" },
              { offset: 0.36, opacity: 0, easing: "linear" },
              { offset: 0.78, opacity: 0, easing: "cubic-bezier(0.11, 0, 0.5, 0)" },
              { offset: 0.86, opacity: 0.22, easing: "ease-out" },
              { offset: 0.94, opacity: 0 },
              { offset: 1, opacity: 0 },
            ],
            { duration: 1580, fill: "forwards" }
          )
        );
      }
    }, 2680);

    // Cut impact: blade flash, screen shake, shard burst, jagged half split
    schedule(() => {
      const blade = bladeRef.current;
      const seal = sealRef.current;
      const stage = stageRef.current;
      const panelA = panelARef.current;
      const panelB = panelBRef.current;
      const shardsWrap = shardsWrapRef.current;

      if (blade) {
        animations.push(
          blade.animate(
            [
              { filter: "brightness(1)" },
              { filter: "brightness(1.65)" },
              { filter: "brightness(1)" },
            ],
            { duration: 240, easing: "ease-out" }
          )
        );
      }

      if (seal) {
        animations.push(
          seal.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 120,
            fill: "forwards",
          })
        );
      }

      if (stage) {
        animations.push(
          stage.animate(
            [
              { transform: "translate3d(0, 0, 0)" },
              { transform: "translate3d(-7px, 5px, 0)" },
              { transform: "translate3d(6px, -4px, 0)" },
              { transform: "translate3d(-4px, 2px, 0)" },
              { transform: "translate3d(2px, -1px, 0)" },
              { transform: "translate3d(0, 0, 0)" },
            ],
            { duration: 260, easing: "ease-out" }
          )
        );
      }

      if (shardsWrap) {
        const shardEls = Array.from(
          shardsWrap.querySelectorAll<HTMLElement>("[data-shard]")
        );
        shardEls.forEach((el, idx) => {
          const vec = SHARD_VECTORS[idx];
          if (!vec) return;
          animations.push(
            el.animate(
              [
                {
                  opacity: 0.95,
                  transform: "translate(-50%, -50%) scale(0.7) rotate(0deg)",
                },
                {
                  opacity: 0,
                  transform: `translate(calc(-50% + ${vec.x}vmax), calc(-50% + ${vec.y}vmax)) scale(${vec.scale}) rotate(${vec.rot}deg)`,
                },
              ],
              {
                duration: 760,
                easing: "cubic-bezier(0.16, 1, 0.3, 1)",
                fill: "forwards",
              }
            )
          );
        });
      }

      if (panelA) {
        animations.push(
          panelA.animate(
            [
              {
                offset: 0,
                transform: "translate3d(0, 0, 0) rotate(0deg)",
                easing: "cubic-bezier(0.5, 1, 0.89, 1)",
              },
              {
                offset: 0.085,
                transform: "translate3d(0.9vmax, 0.4vmax, 0) rotate(0.38deg)",
                easing: "cubic-bezier(0.5, 0, 0.75, 0)",
              },
              {
                offset: 1,
                transform: "translate3d(-46vmax, 58vmax, 0) rotate(-10deg)",
              },
            ],
            {
              duration: 810,
              fill: "forwards",
            }
          )
        );
      }

      if (panelB) {
        animations.push(
          panelB.animate(
            [
              {
                offset: 0,
                transform: "translate3d(0, 0, 0) rotate(0deg)",
                easing: "cubic-bezier(0.5, 1, 0.89, 1)",
              },
              {
                offset: 0.085,
                transform: "translate3d(-0.9vmax, 0.4vmax, 0) rotate(-0.38deg)",
                easing: "cubic-bezier(0.5, 0, 0.75, 0)",
              },
              {
                offset: 1,
                transform: "translate3d(46vmax, 64vmax, 0) rotate(10deg)",
              },
            ],
            {
              duration: 850,
              fill: "forwards",
            }
          )
        );
      }
    }, 4140);

    // Katana fade-out right after landing in the center
    schedule(() => {
      const katana = katanaRef.current;
      if (!katana) return;
      animations.push(
        katana.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 160,
          easing: "cubic-bezier(0.11, 0, 0.5, 0)",
          fill: "forwards",
        })
      );
    }, 4240);

    // Final overlay fade & unmount
    schedule(() => {
      const overlay = overlayRef.current;
      if (!overlay) {
        finishIntro();
        return;
      }
      const fadeAnim = overlay.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 440,
        easing: "cubic-bezier(0.11, 0, 0.5, 0)",
        fill: "forwards",
      });
      animations.push(fadeAnim);
      fadeAnim.onfinish = finishIntro;
    }, 4760);

    // Fallback cleanup timer
    schedule(finishIntro, 6500);

    return () => {
      cancelAnimationFrame(progressRaf);
      timers.forEach((id) => clearTimeout(id));
      animations.forEach((anim) => anim.cancel());
      window.removeEventListener("keydown", onKeyDown);
      document.documentElement.style.overflow = "";
    };
  }, [finishIntro]);

  if (!active) return null;

  const panelProps = {
    visibleLines,
    progress,
    showStatus,
    showWaiting,
    showTitle,
    chromeVisible,
  };

  return (
    <div
      ref={overlayRef}
      className="intro-overlay"
      aria-hidden="true"
    >
      <div ref={stageRef} className="intro-stage">
        <div ref={sealRef} className="intro-seal" />

        <div ref={panelARef} className="intro-panel intro-panel-a">
          <TerminalPanelContent {...panelProps} />
        </div>

        <div ref={panelBRef} className="intro-panel intro-panel-b">
          <TerminalPanelContent {...panelProps} />
        </div>

        <div ref={shardsWrapRef} className="intro-shards">
          {SHARD_VECTORS.map((shard) => (
            <span
              key={shard.id}
              data-shard=""
              className="intro-shard"
              style={{
                width: `${shard.w}px`,
                height: `${shard.h}px`,
              }}
            />
          ))}
        </div>

        <div ref={katanaRef} className="intro-katana">
          <div ref={ghost1Ref} className="intro-katana-ghost intro-katana-ghost-1">
            <KatanaSvg className="h-full w-full" />
          </div>
          <div ref={ghost2Ref} className="intro-katana-ghost intro-katana-ghost-2">
            <KatanaSvg className="h-full w-full" />
          </div>
          <div ref={bladeRef} className="intro-katana-blade">
            <KatanaSvg className="h-full w-full" />
          </div>
        </div>

        <button
          type="button"
          onClick={finishIntro}
          className="pointer-events-auto fixed bottom-10 right-5 z-20 rounded-md border border-white/10 bg-black/45 px-2 py-0.5 font-mono text-[10px] text-zinc-500 backdrop-blur-sm transition-colors hover:border-white/25 hover:text-zinc-200 cursor-pointer"
        >
          skip [esc]
        </button>
      </div>
    </div>
  );
}
