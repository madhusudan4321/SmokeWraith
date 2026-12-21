"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { ArrowUp } from "lucide-react";

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function triggerScrollToTop() {
  window.dispatchEvent(new CustomEvent("portfolio:scroll-top"));
}

export function MotionEngine() {
  const pathname = usePathname();
  const lenisRef = React.useRef<Lenis | null>(null);

  const cursorRef = React.useRef<HTMLDivElement>(null);
  const followerRef = React.useRef<HTMLDivElement>(null);
  const dotWrapRef = React.useRef<HTMLDivElement>(null);
  const labelRef = React.useRef<HTMLSpanElement>(null);
  const burstRef = React.useRef<HTMLDivElement>(null);

  // Set motion attribute & Lenis smooth scrolling
  React.useEffect(() => {
    const root = document.documentElement;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncMotionAttr = () => {
      root.setAttribute("data-motion", motionQuery.matches ? "reduced" : "ok");
    };
    syncMotionAttr();
    motionQuery.addEventListener("change", syncMotionAttr);

    if (motionQuery.matches) {
      return () => {
        motionQuery.removeEventListener("change", syncMotionAttr);
      };
    }

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      respectReducedMotion: true,
    });
    lenisRef.current = lenis;

    const updateScrollMetrics = (scrollY: number) => {
      const vh = window.innerHeight;
      const maxScroll = Math.max(1, root.scrollHeight - vh);
      const progress = clamp(scrollY / maxScroll, 0, 1);
      root.style.setProperty("--page-progress", progress.toFixed(4));
      root.dataset.scrolled = String(scrollY > vh * 0.35);
    };

    updateScrollMetrics(window.scrollY);
    lenis.on("scroll", ({ scroll }) => {
      updateScrollMetrics(scroll);
    });

    const onScrollTop = () => {
      lenis.scrollTo(0, { duration: 1.1 });
    };
    window.addEventListener("portfolio:scroll-top", onScrollTop);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("portfolio:scroll-top", onScrollTop);
      motionQuery.removeEventListener("change", syncMotionAttr);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Route-change scroll reset + IntersectionObserver for [data-reveal]
  React.useEffect(() => {
    const root = document.documentElement;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
    root.style.setProperty("--page-progress", "0");
    root.dataset.scrolled = "false";

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-visible])")
    );
    if (elements.length === 0) return;

    const revealVisible = (
      observer: IntersectionObserver,
      targets: HTMLElement[]
    ) => {
      for (const el of targets) {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.98 && rect.bottom > 0) {
          el.dataset.visible = "true";
        } else {
          observer.observe(el);
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.visible = "true";
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -3% 0px" }
    );

    revealVisible(observer, elements);

    const frame = requestAnimationFrame(() => {
      const remaining = Array.from(
        document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-visible])")
      );
      if (remaining.length > 0) {
        revealVisible(observer, remaining);
      }
    });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [pathname]);

  // Reset cursor state cleanly after route transitions
  React.useEffect(() => {
    const cursorEl = cursorRef.current;
    const labelEl = labelRef.current;
    if (cursorEl) {
      cursorEl.dataset.state = "idle";
      cursorEl.dataset.pressed = "false";
    }
    if (labelEl) {
      labelEl.textContent = "";
    }
  }, [pathname]);

  // Pointer engine: spotlight cards, magnetic buttons, and custom cursor (fine-pointer only)
  React.useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) return;

    const cursorEl = cursorRef.current;
    const followerEl = followerRef.current;
    const dotWrapEl = dotWrapRef.current;
    const labelEl = labelRef.current;
    const burstEl = burstRef.current;

    let cursorActive = false;
    let targetX = -100;
    let targetY = -100;
    let followX = -100;
    let followY = -100;
    let lastFrameTime = 0;
    let cursorRaf = 0;

    let pointerRaf = 0;
    let lastEvent: PointerEvent | null = null;
    let activeMagnetic: HTMLElement | null = null;

    const FOLLOW_SPEED = 26;

    const resetMagnetic = (el: HTMLElement) => {
      el.style.setProperty("--tx", "0px");
      el.style.setProperty("--ty", "0px");
    };

    const setCursorState = (state: string, label: string) => {
      if (!cursorEl || !labelEl) return;
      if (cursorEl.dataset.state === state && labelEl.textContent === label) {
        return;
      }
      cursorEl.dataset.state = state;
      labelEl.textContent = label;
    };

    const applyDotTransform = (x: number, y: number) => {
      if (!dotWrapEl) return;
      dotWrapEl.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const applyFollowerTransform = (x: number, y: number) => {
      if (!followerEl) return;
      followerEl.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
    };

    const tickFollower = (now: number) => {
      const dt = Math.min(Math.max((now - lastFrameTime) / 1000, 0.001), 0.035);
      lastFrameTime = now;

      const alpha = 1 - Math.exp(-FOLLOW_SPEED * dt);
      const dx = targetX - followX;
      const dy = targetY - followY;

      if (Math.abs(dx) < 0.08 && Math.abs(dy) < 0.08) {
        followX = targetX;
        followY = targetY;
        applyFollowerTransform(followX, followY);
        cursorRaf = 0;
        return;
      }

      followX += dx * alpha;
      followY += dy * alpha;
      applyFollowerTransform(followX, followY);
      cursorRaf = requestAnimationFrame(tickFollower);
    };

    const processPointer = () => {
      pointerRaf = 0;
      const e = lastEvent;
      const target = e?.target instanceof Element ? e.target : null;
      if (!e || !target) return;

      const interactive =
        target.closest<HTMLElement>("[data-cursor]") ??
        target.closest<HTMLElement>(
          "a, button, [role='button'], summary, label, select, input, textarea"
        ) ??
        null;

      if (!interactive) {
        setCursorState("idle", "");
      } else if (interactive.dataset.cursor) {
        setCursorState(
          interactive.dataset.cursor,
          interactive.dataset.cursorLabel ?? interactive.dataset.cursor
        );
      } else if (interactive.matches("input, textarea, select")) {
        setCursorState("text", "");
      } else {
        setCursorState("link", "");
      }

      const spotlightEl = target.closest<HTMLElement>("[data-spotlight]");
      if (spotlightEl) {
        const rect = spotlightEl.getBoundingClientRect();
        spotlightEl.style.setProperty("--sx", `${e.clientX - rect.left}px`);
        spotlightEl.style.setProperty("--sy", `${e.clientY - rect.top}px`);
      }

      const magneticEl = target.closest<HTMLElement>("[data-magnetic]");
      if (activeMagnetic && activeMagnetic !== magneticEl) {
        resetMagnetic(activeMagnetic);
      }
      if (magneticEl) {
        const rect = magneticEl.getBoundingClientRect();
        const strength = parseFloat(magneticEl.dataset.magnetic ?? "0.28") || 0.28;
        const dx = e.clientX - (rect.left + rect.width / 2);
        const dy = e.clientY - (rect.top + rect.height / 2);
        magneticEl.style.setProperty("--tx", `${(dx * strength).toFixed(1)}px`);
        magneticEl.style.setProperty("--ty", `${(dy * strength).toFixed(1)}px`);
      }
      activeMagnetic = magneticEl;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;

      const wasVisible = cursorEl?.dataset.visible === "true";
      targetX = e.clientX;
      targetY = e.clientY;

      if (!cursorActive) {
        cursorActive = true;
        document.documentElement.classList.add("has-custom-cursor");
      }

      if (cursorEl) {
        cursorEl.dataset.visible = "true";
      }

      applyDotTransform(targetX, targetY);

      if (!wasVisible) {
        followX = targetX;
        followY = targetY;
        applyFollowerTransform(followX, followY);
      } else if (!cursorRaf) {
        lastFrameTime = performance.now();
        cursorRaf = requestAnimationFrame(tickFollower);
      }

      lastEvent = e;
      if (!pointerRaf) {
        pointerRaf = requestAnimationFrame(processPointer);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !cursorEl || !burstEl) return;
      cursorEl.dataset.pressed = "true";

      for (let i = 0; i < 8; i += 1) {
        const particle = document.createElement("span");
        particle.className = "custom-cursor-particle";
        particle.style.left = `${e.clientX}px`;
        particle.style.top = `${e.clientY}px`;
        burstEl.appendChild(particle);

        const angle = (Math.PI * 2 * i) / 8 + Math.random() * 0.45;
        const dist = 22 + Math.random() * 22;
        const anim = particle.animate(
          [
            { transform: "translate(-50%, -50%) scale(1)", opacity: 0.9 },
            {
              transform: `translate(calc(-50% + ${Math.cos(angle) * dist}px), calc(-50% + ${Math.sin(angle) * dist}px)) scale(0)`,
              opacity: 0,
            },
          ],
          {
            duration: 550 + Math.random() * 180,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          }
        );
        anim.onfinish = () => particle.remove();
      }
    };

    const onPointerUp = () => {
      if (cursorEl) {
        cursorEl.dataset.pressed = "false";
      }
    };

    const onPointerLeave = () => {
      if (cursorEl) {
        cursorEl.dataset.visible = "false";
      }
      if (activeMagnetic) {
        resetMagnetic(activeMagnetic);
        activeMagnetic = null;
      }
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("pointerup", onPointerUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);

    return () => {
      cancelAnimationFrame(cursorRaf);
      cancelAnimationFrame(pointerRaf);
      document.documentElement.classList.remove("has-custom-cursor");
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointerup", onPointerUp);
      document.documentElement.removeEventListener(
        "pointerleave",
        onPointerLeave
      );
    };
  }, []);

  const radius = 20;
  const circumference = 2 * Math.PI * radius;

  return (
    <>
      {/* Fixed top scroll progress indicator */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2.5px]"
      >
        <div className="scroll-progress-bar h-full w-full bg-gradient-to-r from-[#A87945] via-[#D6A65D] to-[#E9C98E]" />
      </div>

      {/* Floating circular progress Back-to-Top button */}
      <button
        type="button"
        onClick={triggerScrollToTop}
        aria-label="Scroll back to top"
        className="floating-top-btn fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full border border-border-strong bg-surface-elevated/90 text-foreground shadow-xl backdrop-blur-md hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <svg
          viewBox="0 0 48 48"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
        >
          <circle
            cx="24"
            cy="24"
            r={radius}
            fill="none"
            stroke="rgba(148, 163, 184, 0.18)"
            strokeWidth="2.5"
          />
          <circle
            cx="24"
            cy="24"
            r={radius}
            fill="none"
            stroke="#D6A65D"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            style={{
              strokeDashoffset: `calc(${circumference} * (1 - var(--page-progress, 0)))`,
            }}
          />
        </svg>
        <ArrowUp className="relative h-4 w-4" aria-hidden="true" />
      </button>

      {/* Custom Cursor (fine pointer devices) */}
      <div
        ref={cursorRef}
        className="custom-cursor"
        aria-hidden="true"
        data-state="idle"
        data-visible="false"
        data-pressed="false"
      >
        <div ref={followerRef} className="custom-cursor-follower">
          <div className="custom-cursor-ring" />
          <span ref={labelRef} className="custom-cursor-label" />
        </div>
        <div ref={dotWrapRef} className="custom-cursor-dot-wrap">
          <div className="custom-cursor-dot" />
        </div>
        <div ref={burstRef} className="custom-cursor-burst" />
      </div>
    </>
  );
}
