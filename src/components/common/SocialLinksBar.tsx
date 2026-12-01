import { Mail } from "lucide-react";
import type { SocialLink } from "@/types/portfolio";
import { cn } from "@/lib/utils";
import { GitHubIcon, LinkedInIcon } from "@/components/common/BrandIcons";

interface SocialIconProps {
  platform: SocialLink["platform"];
  className?: string;
}

export function SocialIcon({ platform, className }: SocialIconProps) {
  switch (platform) {
    case "github":
      return <GitHubIcon className={className} />;
    case "linkedin":
      return <LinkedInIcon className={className} />;
    case "email":
      return <Mail className={cn("h-4 w-4", className)} aria-hidden="true" />;
  }
}

interface SocialLinksBarProps {
  links: SocialLink[];
  showEmail?: boolean;
  className?: string;
}

export function SocialLinksBar({
  links,
  showEmail = false,
  className,
}: SocialLinksBarProps) {
  const filtered = showEmail
    ? links
    : links.filter((item) => item.platform !== "email");

  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      {filtered.map((item) =>
        item.href ? (
          <a
            key={item.platform}
            href={item.href}
            target={item.platform === "email" ? undefined : "_blank"}
            rel={item.platform === "email" ? undefined : "noopener noreferrer"}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface/80 px-3.5 py-2 text-sm text-secondary-foreground transition-colors hover:border-border-strong hover:bg-surface-elevated hover:text-foreground"
          >
            <SocialIcon platform={item.platform} />
            <span>{item.label}</span>
          </a>
        ) : (
          <span
            key={item.platform}
            title={`Configure ${item.handle} in .env.local`}
            aria-disabled="true"
            className="inline-flex items-center gap-2 rounded-lg border border-border/60 bg-surface/40 px-3.5 py-2 text-sm text-slate-500"
          >
            <SocialIcon platform={item.platform} />
            <span>{item.label}</span>
            <span className="font-mono text-[11px] text-slate-500">
              (pending URL)
            </span>
          </span>
        )
      )}
    </div>
  );
}
