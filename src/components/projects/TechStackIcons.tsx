import * as React from "react";
import { Code2 } from "lucide-react";

interface TechIconProps {
  name: string;
  className?: string;
}

export function TechStackIcon({ name, className = "h-3.5 w-3.5" }: TechIconProps) {
  const key = name.trim().toLowerCase();

  if (key.includes("next")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#18181b" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1.2" />
        <path
          d="M8.5 16.5V7.5L17 18.5"
          stroke="#ffffff"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M15.5 7.5V12.5" stroke="#ffffff" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  if (key.includes("react")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="#61dafb" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61dafb" strokeWidth="1.4" />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(60 12 12)"
          stroke="#61dafb"
          strokeWidth="1.4"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(120 12 12)"
          stroke="#61dafb"
          strokeWidth="1.4"
        />
      </svg>
    );
  }

  if (key.includes("node")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M12 2.5L20.2 7.25V16.75L12 21.5L3.8 16.75V7.25L12 2.5Z"
          fill="#16301c"
          stroke="#539e43"
          strokeWidth="1.6"
        />
        <path
          d="M9.5 14.5C10.2 15.2 11 15.5 12 15.5C13.6 15.5 14.5 14.7 14.5 13.5C14.5 12.2 13.5 11.8 11.8 11.5C10.2 11.2 9.5 10.7 9.5 9.7C9.5 8.6 10.4 8 11.9 8C12.9 8 13.6 8.3 14.2 8.8"
          stroke="#68c456"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (key.includes("express")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="#27272a" stroke="#a1a1aa" strokeOpacity="0.45" strokeWidth="1.2" />
        <text
          x="12"
          y="15.2"
          textAnchor="middle"
          fill="#e4e4e7"
          fontFamily="ui-monospace, monospace"
          fontSize="9.5"
          fontWeight="700"
        >
          ex
        </text>
      </svg>
    );
  }

  if (key.includes("mongo")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M12 2.5C14.8 6.4 16.5 9.6 16.5 13.2C16.5 16.5 14.6 19.2 12 20.8C9.4 19.2 7.5 16.5 7.5 13.2C7.5 9.6 9.2 6.4 12 2.5Z"
          fill="#10aa50"
          fillOpacity="0.9"
        />
        <path d="M12 5V21.5" stroke="#b8e9c8" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }

  if (key.includes("socket")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="#18181b" stroke="#e4e4e7" strokeWidth="1.5" />
        <path d="M13.3 6.2L8.4 12.6H12L10.7 17.8L15.6 11.4H12L13.3 6.2Z" fill="#f4f4f5" />
      </svg>
    );
  }

  return <Code2 className={`${className} text-zinc-300`} aria-hidden="true" />;
}
