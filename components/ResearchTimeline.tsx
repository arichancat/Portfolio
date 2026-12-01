import React from "react";
import { Calendar, Building2 } from "lucide-react";
import { researchEntries } from "@/data/research";
import { HandDrawnFlower, SparkleStar } from "./DecorativeElements";
import { RevealOnScroll } from "./RevealOnScroll";

export function ResearchTimeline() {
  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="snap-section relative px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <RevealOnScroll>
          <div className="mb-14 max-w-2xl">
            <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--secondary)]">
              <HandDrawnFlower className="h-4 w-4 text-[var(--primary)]" />
              <span>Academic Journey</span>
            </div>
            <h2
              id="research-heading"
              className="font-display text-4xl font-semibold tracking-tight text-[var(--text)] sm:text-5xl"
            >
              Research Experience
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              A chronological timeline of research internships, fellowships, and
              collaborative investigations across AI safety, clinical NLP,
              speech forensics, and scientific machine learning.
            </p>
          </div>
        </RevealOnScroll>

        {/* Vertical Timeline */}
        <div className="relative">
          {/* Vertical lavender line */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-[var(--primary)]/20 via-[var(--secondary)]/60 to-[var(--primary)]/20 md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-10 md:space-y-12">
            {researchEntries.map((entry, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <RevealOnScroll key={entry.id} delayMs={Math.min(idx * 45, 220)}>
                  <div className="relative pl-12 md:grid md:grid-cols-2 md:gap-10 md:pl-0">
                    {/* Center / Left Timeline Marker */}
                    <div
                      aria-hidden="true"
                      className="absolute left-4 top-6 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg)] shadow-sm md:left-1/2"
                    >
                      {entry.accentType === "flower" ? (
                        <HandDrawnFlower className="h-4 w-4 text-[var(--primary)]" />
                      ) : (
                        <SparkleStar className="h-3.5 w-3.5 text-[var(--secondary)]" />
                      )}
                    </div>

                    {/* Card placement: alternating left/right on desktop */}
                    <article
                      className={`group rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow-soft)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] sm:p-6 ${
                        isLeft ? "md:col-start-1" : "md:col-start-2"
                      }`}
                    >
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--pill-bg)] px-3 py-1 text-xs font-medium text-[var(--pill-text)]">
                          <Calendar className="h-3 w-3 text-[var(--primary)]" />
                          {entry.period}
                        </span>
                        <span className="text-xs font-medium text-[var(--secondary)]">
                          {entry.researchArea}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-semibold leading-snug text-[var(--text)] sm:text-2xl">
                        {entry.title}
                      </h3>

                      <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[var(--text-muted)] sm:text-sm">
                        <span className="inline-flex items-center gap-1 text-[var(--text)]">
                          <Building2 className="h-3.5 w-3.5 text-[var(--primary)]" />
                          {entry.role} · {entry.institution}
                        </span>
                        {entry.supervisor && (
                          <span className="text-[var(--text-muted)]">
                            ({entry.supervisor})
                          </span>
                        )}
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                        {entry.summary}
                      </p>

                      <ul className="mt-3 space-y-1.5 border-t border-[var(--border)]/60 pt-3 text-xs leading-relaxed text-[var(--text-muted)] sm:text-[13px]">
                        {entry.contributions.map((item, cIdx) => (
                          <li key={cIdx} className="flex gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {entry.tools.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {entry.tools.map((tool) => (
                            <span
                              key={tool}
                              className="rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-muted)]"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      )}
                    </article>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
