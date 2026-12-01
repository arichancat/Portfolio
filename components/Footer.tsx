import React from "react";
import { ExternalLink, FileText, GraduationCap, Mail } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { HandDrawnFlower, TinyHeartDoodle } from "./DecorativeElements";

const QUICK_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#research", label: "Research" },
  { href: "#publications", label: "Publications" },
  { href: "#skills", label: "Skills" },
  { href: "#my-corner", label: "My Corner" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]/70 px-4 py-12 backdrop-blur-sm sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Identity & Closing Message */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <HandDrawnFlower className="h-5 w-5 text-[var(--primary)]" />
              <span className="font-display text-2xl font-semibold text-[var(--text)]">
                {portfolioData.name}
              </span>
            </div>
            <p className="font-annotation flex items-center gap-2 text-xs tracking-wide text-[var(--secondary)] sm:text-sm">
              <span>{portfolioData.footer.closingMessage}</span>
              <TinyHeartDoodle className="h-3.5 w-3.5 shrink-0 text-[var(--accent-blush)]" />
            </p>
          </div>

          {/* Contact & External Links */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${portfolioData.email}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--border-strong)]"
            >
              <Mail className="h-3.5 w-3.5 text-[var(--primary)]" />
              <span>{portfolioData.email}</span>
            </a>

            <a
              href={portfolioData.scholarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--border-strong)]"
            >
              <GraduationCap className="h-3.5 w-3.5 text-[var(--secondary)]" />
              <span>Google Scholar</span>
              <ExternalLink className="h-3 w-3 text-[var(--text-muted)]" />
            </a>

            <a
              href={portfolioData.resume.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--border-strong)]"
            >
              <FileText className="h-3.5 w-3.5 text-[var(--accent-blush)]" />
              <span>Resume</span>
              <ExternalLink className="h-3 w-3 text-[var(--text-muted)]" />
            </a>
          </div>
        </div>

        {/* Bottom row: Quick Nav & Copyright */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[var(--border)]/60 pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-4">
            {QUICK_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-[var(--text)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <p>
            © {year} {portfolioData.footer.copyrightName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
