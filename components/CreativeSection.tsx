import React from "react";
import { ExternalLink, Feather, Instagram, Sparkles } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import {
  HandDrawnFlower,
  SparkleStar,
  TinyHeartDoodle,
} from "./DecorativeElements";

export function CreativeSection() {
  const { myCorner } = portfolioData;

  return (
    <section
      id="my-corner"
      aria-labelledby="my-corner-heading"
      className="snap-section relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8"
    >
      {/* Subtle organic background shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-12 h-72 w-72 rounded-full bg-[var(--primary)]/14 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 bottom-12 h-64 w-64 rounded-full bg-[var(--secondary)]/14 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl">
        <div className="mb-12 max-w-2xl">
          <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--secondary)]">
            <Sparkles className="h-3.5 w-3.5 text-[var(--primary)]" />
            <span>Personal Space &amp; Poetry</span>
          </div>
          <h2
            id="my-corner-heading"
            className="font-display text-4xl font-semibold tracking-tight text-[var(--text)] sm:text-5xl"
          >
            {myCorner.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            {myCorner.intro}
          </p>
        </div>

        {/* Aesthetic Poem Card */}
        <div className="mx-auto max-w-2xl">
          <article className="relative overflow-hidden rounded-[2.25rem] border border-[var(--border-strong)] bg-[var(--surface)] p-7 shadow-[var(--shadow-soft)] backdrop-blur-md sm:p-10">
            {/* Decorative floral & sparkle accents */}
            <HandDrawnFlower className="animate-petal-sway pointer-events-none absolute -right-4 -top-4 h-20 w-20 text-[var(--primary)]/25" />
            <SparkleStar className="animate-sparkle-pulse pointer-events-none absolute left-6 top-6 h-4 w-4 text-[var(--secondary)]/70" />
            <TinyHeartDoodle className="pointer-events-none absolute bottom-6 right-7 h-4 w-4 text-[var(--accent-blush)]/70" />

            <div className="relative">
              <div className="mb-6 flex items-center justify-between gap-4 border-b border-[var(--border)]/60 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--pill-bg)] text-[var(--primary)]">
                    <Feather className="h-4 w-4" />
                  </span>
                  <span className="font-annotation text-xs uppercase tracking-[0.2em] text-[var(--secondary)]">
                    {myCorner.poem.caption}
                  </span>
                </div>
                <HandDrawnFlower className="h-5 w-5 text-[var(--primary)]/80" />
              </div>

              <blockquote className="font-display space-y-1.5 text-xl leading-relaxed text-[var(--text)] sm:text-2xl sm:leading-relaxed">
                {myCorner.poem.lines.map((line, index) =>
                  line === "" ? (
                    <div key={index} className="h-3" aria-hidden="true" />
                  ) : (
                    <p key={index}>{line}</p>
                  )
                )}
              </blockquote>
            </div>
          </article>

          {/* Instagram Link directly below the poem card */}
          <div className="mt-8 flex justify-center">
            <a
              href={myCorner.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-6 py-2.5 text-sm font-medium text-[var(--text)] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--primary)] hover:bg-[var(--pill-bg)]"
            >
              <Instagram className="h-4 w-4 text-[var(--primary)] transition-transform duration-200 group-hover:scale-110" />
              <span className="lowercase tracking-wide">
                {myCorner.instagram.label}
              </span>
              <ExternalLink className="h-3.5 w-3.5 text-[var(--secondary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
