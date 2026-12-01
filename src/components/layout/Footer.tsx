import Link from "next/link";
import { siteConfig } from "@/data/site";
import { SocialIcon } from "@/components/common/SocialLinksBar";
import { BackToTopButton } from "@/components/layout/BackToTopButton";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-base font-semibold tracking-tight text-foreground"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md border border-border-strong bg-surface-elevated font-mono text-[10px] font-semibold tracking-tight text-accent-blue">
                SW
              </span>
              <span>{siteConfig.name}</span>
            </Link>
            <p className="text-sm text-muted-foreground">{siteConfig.tagline}</p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {siteConfig.navItems.map((item) => (
              <Link
                key={item.sectionId}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-2.5">
            {siteConfig.socials.map((social) =>
              social.href ? (
                <a
                  key={social.platform}
                  href={social.href}
                  target={social.platform === "email" ? undefined : "_blank"}
                  rel={
                    social.platform === "email"
                      ? undefined
                      : "noopener noreferrer"
                  }
                  aria-label={social.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground transition-colors hover:border-border-strong hover:bg-surface-elevated hover:text-foreground"
                >
                  <SocialIcon platform={social.platform} />
                </a>
              ) : (
                <span
                  key={social.platform}
                  title={`${social.label} (${social.handle})`}
                  aria-disabled="true"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border/50 bg-surface/40 text-slate-600"
                >
                  <SocialIcon platform={social.platform} />
                </span>
              )
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-border/80 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground">
            &copy; {currentYear} {siteConfig.name}. Built with Next.js &amp;
            TypeScript.
          </p>
          <BackToTopButton />
        </div>
      </div>
    </footer>
  );
}
