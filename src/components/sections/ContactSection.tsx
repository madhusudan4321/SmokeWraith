import { siteConfig } from "@/data/site";
import { SectionHeader } from "@/components/common/SectionHeader";
import { SocialIcon } from "@/components/common/SocialLinksBar";
import { StaggerGroup, StaggerItem } from "@/components/motion/PageTransition";
import { ContactForm } from "@/components/sections/ContactForm";

export function ContactSection() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <StaggerGroup className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-6 lg:col-span-5">
            <SectionHeader
              eyebrow="Contact"
              title="Let's discuss your project or opportunity"
              description="Available for freelance web development, software engineering internships, and full-stack engineering roles."
              as="h1"
            />

            <StaggerItem>
              <div className="space-y-3 pt-2">
                {siteConfig.socials.map((item) => (
                  <div
                    key={item.platform}
                    data-spotlight=""
                    className="flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-3.5"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-elevated text-accent-blue">
                        <SocialIcon platform={item.platform} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                          {item.label}
                        </p>
                        <p className="truncate text-sm text-foreground">
                          {item.handle}
                        </p>
                      </div>
                    </div>

                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.platform === "email" ? undefined : "_blank"}
                        rel={
                          item.platform === "email"
                            ? undefined
                            : "noopener noreferrer"
                        }
                        className="ml-3 shrink-0 rounded-md border border-border px-3 py-1.5 text-xs font-medium text-secondary-foreground transition-colors hover:border-border-strong hover:bg-surface-elevated hover:text-foreground"
                      >
                        Open
                      </a>
                    ) : (
                      <span className="ml-3 shrink-0 font-mono text-[11px] text-slate-500">
                        Pending
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </StaggerItem>
          </div>

          <StaggerItem className="lg:col-span-7">
            <ContactForm />
          </StaggerItem>
        </StaggerGroup>
      </div>
    </section>
  );
}
