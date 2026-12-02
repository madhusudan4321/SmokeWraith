import { cn } from "@/lib/utils";
import { siteConfig } from "@/data/site";

interface BrandMarkProps {
  className?: string;
  textClassName?: string;
}

export function BrandMark({ className, textClassName }: BrandMarkProps) {
  const firstChar = siteConfig.name.slice(0, 1);
  const restChars = siteConfig.name.slice(1);

  return (
    <span
      className={cn(
        "relative inline-flex flex-col items-stretch leading-none select-none",
        className
      )}
    >
      <span
        className={cn(
          "relative z-10 text-base font-semibold tracking-tight text-foreground",
          textClassName
        )}
      >
        <span
          className="inline-block bg-gradient-to-t from-orange-400 via-amber-200 to-slate-50 bg-clip-text text-transparent"
          style={{
            filter: "drop-shadow(0 2px 6px rgba(249, 115, 22, 0.65))",
          }}
        >
          {firstChar}
        </span>
        <span>{restChars}</span>
      </span>

      <svg
        viewBox="0 0 150 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="-mt-0.5 -translate-x-1.5 h-3.5 w-[calc(100%+8px)] overflow-visible"
      >
        <defs>
          <radialGradient id="cigar-flame-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fed7aa" stopOpacity="0.85" />
            <stop offset="40%" stopColor="#f97316" stopOpacity="0.55" />
            <stop offset="75%" stopColor="#ea580c" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
          </radialGradient>
          <linearGradient
            id="cigar-flame-body"
            x1="10"
            y1="10"
            x2="7"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#ea580c" />
            <stop offset="55%" stopColor="#fb923c" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>
          <linearGradient
            id="cigar-paper"
            x1="20"
            y1="7"
            x2="20"
            y2="13"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="65%" stopColor="#e2e8f0" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>
          <linearGradient
            id="cigar-cork"
            x1="108"
            y1="7"
            x2="108"
            y2="13"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#d98a4e" />
            <stop offset="55%" stopColor="#b86b35" />
            <stop offset="100%" stopColor="#854820" />
          </linearGradient>
        </defs>

        {/* Rising curling smoke wisps on the left above the lit tip */}
        <path
          d="M9 4 C6 -3, 14 -9, 8 -16 C4 -21, 11 -27, 7 -32"
          stroke="#cbd5e1"
          strokeOpacity="0.65"
          strokeWidth="1.25"
          strokeLinecap="round"
          className="animate-smoke-flow"
        />
        <path
          d="M11.5 4.5 C15 -2, 7 -8, 12 -15 C16 -20, 9 -25, 13 -30"
          stroke="#94a3b8"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeLinecap="round"
          className="animate-smoke-flow-slow"
        />

        {/* Soft orange bounce glow under S */}
        <ellipse
          cx="9"
          cy="6.5"
          rx="10"
          ry="7"
          fill="url(#cigar-flame-glow)"
          className="animate-ember-pulse"
        />

        {/* Cigarette paper body (center-left to filter) */}
        <rect
          x="17"
          y="7.4"
          width="101"
          height="5.2"
          rx="0.5"
          fill="url(#cigar-paper)"
        />

        {/* Subtle cigarette paper ribs */}
        <g stroke="#94a3b8" strokeOpacity="0.38" strokeWidth="0.55">
          <line x1="27" y1="7.5" x2="27" y2="12.5" />
          <line x1="36" y1="7.5" x2="36" y2="12.5" />
          <line x1="45" y1="7.5" x2="45" y2="12.5" />
          <line x1="54" y1="7.5" x2="54" y2="12.5" />
          <line x1="63" y1="7.5" x2="63" y2="12.5" />
          <line x1="72" y1="7.5" x2="72" y2="12.5" />
          <line x1="81" y1="7.5" x2="81" y2="12.5" />
          <line x1="90" y1="7.5" x2="90" y2="12.5" />
          <line x1="99" y1="7.5" x2="99" y2="12.5" />
          <line x1="108" y1="7.5" x2="108" y2="12.5" />
        </g>

        {/* Gold cork divider band */}
        <rect
          x="117.2"
          y="7.4"
          width="1.8"
          height="5.2"
          fill="#f59e0b"
          fillOpacity="0.85"
        />

        {/* Cork filter on the right (under H) */}
        <rect
          x="119"
          y="7.4"
          width="29"
          height="5.2"
          rx="1.6"
          fill="url(#cigar-cork)"
        />
        {/* Cork texture flecks */}
        <g fill="#6b3413" fillOpacity="0.55">
          <circle cx="124" cy="9.2" r="0.6" />
          <circle cx="130" cy="11" r="0.65" />
          <circle cx="136" cy="8.9" r="0.55" />
          <circle cx="141" cy="10.8" r="0.6" />
          <circle cx="144.5" cy="9.1" r="0.5" />
        </g>

        {/* Jagged charred ash tip on the left (under S) */}
        <path
          d="M17.5 7.4 L11.5 7.7 L9.8 9.2 L10.8 10.6 L9.5 11.8 L11.8 12.6 L17.5 12.6 Z"
          fill="#475569"
        />
        <path
          d="M17.5 7.4 L14.5 8.1 L15.2 9.9 L14 11.4 L16 12.6 L17.5 12.6 Z"
          fill="#1e293b"
        />
        {/* Glowing burn line between ash and paper */}
        <path
          d="M16.8 7.6 L15.4 9.1 L16.2 10.7 L15.3 12.4"
          stroke="#fb923c"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Real flickering orange flame licking upward toward S */}
        <g className="animate-flame-flicker">
          <path
            d="M10.2 10.8 C7.6 10.4, 6.2 7.8, 7.6 5.2 C8.5 3.4, 9.6 1.4, 9.8 0.2 C11.4 2.2, 12.8 4.6, 12.4 7.6 C12.2 9.5, 11.2 10.9, 10.2 10.8 Z"
            fill="url(#cigar-flame-body)"
          />
          <path
            d="M10.1 10.2 C8.7 9.8, 8.2 8.2, 9 6.3 C9.4 5.2, 9.9 4.2, 10 3.4 C10.8 4.8, 11.4 6.4, 11.1 8.4 C11 9.5, 10.6 10.3, 10.1 10.2 Z"
            fill="#fef08a"
          />
        </g>
      </svg>
    </span>
  );
}
