import React from "react";
import { BookOpen, ExternalLink, FileText, GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { publicationsData } from "@/data/publications";
import { HandDrawnFlower, SparkleStar } from "./DecorativeElements";
import { RevealOnScroll } from "./RevealOnScroll";

export function PublicationTimeline() {
  return (
    <section
      id="publications"
      aria-labelledby="publications-heading"
      className="snap-section relative px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <RevealOnScroll>
          <div className="mb-14 max-w-2xl">
            <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--secondary)]">
              <SparkleStar className="h-3.5 w-3.5 text-[var(--primary)]" />
              <span>Peer-Reviewed &amp; Accepted Work</span>
            </div>

            <h2
              id="publications-heading"
              className="font-display text-4xl font-semibold tracking-tight text-[var(--text)] sm:text-5xl"
            >
              <a
                href={portfolioData.scholarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 transition-colors hover:text-[var(--primary)]"
              >
                <span>Publications</span>
                <ExternalLink
                  aria-hidden="true"
                  className="h-6 w-6 text-[var(--secondary)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
                <span className="sr-only">
                  {" "}
                  (opens Google Scholar profile in a new tab)
                </span>
              </a>
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              Selected papers across privacy-preserving federated learning,
              clinical psychiatry NLP, and explainable social media analysis.
            </p>
          </div>
        </RevealOnScroll>

        {/* Vertical Publication Map */}
        <div className="relative pl-10 sm:pl-12">
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-3.5 top-4 w-px bg-gradient-to-b from-[var(--primary)]/30 via-[var(--secondary)]/60 to-[var(--primary)]/30 sm:left-4"
          />

          <div className="space-y-8">
            {publicationsData.map((pub, idx) => (
              <RevealOnScroll key={pub.id} delayMs={idx * 70}>
                <article className="group relative rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow-soft)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] sm:p-7">
                  {/* Connector node */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-10 top-7 flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg)] shadow-xs sm:-left-12 sm:h-8 sm:w-8"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-[var(--primary)]" />
                  </div>

                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--pill-bg)] px-3 py-1 text-xs font-semibold text-[var(--pill-text)]">
                      {pub.venue}
                    </span>
                    <span className="font-annotation text-xs font-medium tracking-wider text-[var(--secondary)]">
                      {pub.year}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-semibold leading-snug text-[var(--text)] sm:text-2xl">
                    {pub.title}
                  </h3>

                  <p className="mt-1.5 text-xs font-medium text-[var(--text-muted)] sm:text-sm">
                    {pub.authors}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                    {pub.description}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)]/60 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {pub.keywords.map((kw) => (
                        <span
                          key={kw}
                          className="rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-muted)]"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>

                    {pub.url && !pub.isPlaceholder ? (
                      <a
                        href={pub.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--primary)]/20 px-4 py-1.5 text-xs font-semibold text-[var(--text)] transition-colors hover:bg-[var(--primary)]/35"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        <span>View</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : (
                      <a
                        href={portfolioData.scholarUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Direct paper URL is a placeholder; opens Google Scholar profile"
                        className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[var(--border-strong)] bg-[var(--surface-elevated)] px-4 py-1.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--primary)] hover:text-[var(--text)]"
                      >
                        <FileText className="h-3.5 w-3.5 text-[var(--primary)]" />
                        <span>View Publication · {pub.linkLabel}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </div>

        {/* View All on Google Scholar */}
        <RevealOnScroll delayMs={180}>
          <div className="mt-10 flex justify-center sm:justify-start">
            <a
              href={portfolioData.scholarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--text)] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--surface-elevated)]"
            >
              <GraduationCap className="h-4 w-4 text-[var(--primary)]" />
              <span>View All on Google Scholar</span>
              <ExternalLink className="h-3.5 w-3.5 text-[var(--secondary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              <HandDrawnFlower className="h-4 w-4 text-[var(--primary)]/80" />
            </a>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
