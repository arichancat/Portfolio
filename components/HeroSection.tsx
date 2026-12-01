import React from "react";
import {
  ArrowDown,
  ExternalLink,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import {
  BotanicalIllustration,
  HandDrawnArrow,
  HandDrawnFlower,
  SparkleStar,
  TinyHeartDoodle,
} from "./DecorativeElements";

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="snap-section relative flex min-h-screen items-start px-4 pb-16 pt-24 sm:px-6 lg:px-8 lg:pt-24"
    >
      {/* Ambient organic glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-[var(--primary)]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-16 h-80 w-80 rounded-full bg-[var(--secondary)]/15 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-5xl">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Name, Specialisation, About Me */}
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-muted)] shadow-xs backdrop-blur-sm">
              <GraduationCap className="h-3.5 w-3.5 text-[var(--primary)]" />
              <span>{portfolioData.education.shortInstitution}</span>
              <span aria-hidden="true">·</span>
              <span>{portfolioData.education.degree}</span>
              <span aria-hidden="true" className="hidden sm:inline">
                ·
              </span>
              <span className="hidden items-center gap-1 sm:inline-flex">
                <MapPin className="h-3 w-3 text-[var(--secondary)]" />
                {portfolioData.location}
              </span>
            </div>

            <div className="relative">
              <SparkleStar className="animate-sparkle-pulse pointer-events-none absolute -left-6 -top-4 hidden h-5 w-5 text-[var(--primary)] sm:block" />
              <h1
                id="hero-heading"
                className="font-display text-5xl font-semibold leading-[1.04] tracking-tight text-[var(--text)] sm:text-6xl lg:text-7xl"
              >
                {portfolioData.name}
              </h1>
              <p className="font-annotation mt-2.5 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[var(--secondary)] sm:text-sm">
                <span>{portfolioData.hero.annotation}</span>
                <TinyHeartDoodle className="h-3.5 w-3.5 text-[var(--accent-blush)]" />
              </p>
            </div>

            <div className="space-y-2.5 border-l-2 border-[var(--primary)]/60 pl-4">
              <p className="text-base font-semibold tracking-wide text-[var(--text)] sm:text-lg">
                Interested in{" "}
                <span className="text-[var(--primary)]">
                  {portfolioData.hero.specialisation}
                </span>
              </p>
              <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                {portfolioData.hero.specialisationDescription}
              </p>
            </div>

            <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow-soft)] backdrop-blur-sm sm:p-6">
              <div className="mb-2.5 flex items-center gap-2">
                <HandDrawnFlower className="h-4 w-4 text-[var(--primary)]" />
                <h2 className="font-display text-lg font-semibold text-[var(--text)]">
                  About Me
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-[var(--text-muted)] sm:text-[15px]">
                {portfolioData.hero.aboutMe}
              </p>
              <p className="mt-3.5 rounded-2xl border border-[var(--border)]/70 bg-[var(--surface-elevated)] px-4 py-2.5 text-xs leading-relaxed text-[var(--text)] sm:text-[13px]">
                {portfolioData.hero.coreBelief}
              </p>
            </div>
          </div>

          {/* Right Column: Botanical Illustration + Info Panel */}
          <div className="relative lg:col-span-5 lg:-mt-2">
            <div className="relative mx-auto max-w-md rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-soft)] backdrop-blur-md sm:p-7">
              {/* Abstract floral illustration */}
              <div className="relative mx-auto mb-5 flex h-44 w-44 items-center justify-center sm:h-48 sm:w-48">
                <BotanicalIllustration className="animate-petal-sway h-full w-full text-[var(--primary)]" />
                <SparkleStar className="animate-sparkle-pulse absolute right-3 top-4 h-4 w-4 text-[var(--secondary)]" />
              </div>

              <div className="mb-4 flex items-center justify-between">
                <span className="font-annotation text-xs uppercase tracking-[0.18em] text-[var(--secondary)]">
                  Quick links &amp; Contact
                </span>
                <HandDrawnArrow className="h-6 w-12 text-[var(--primary)]/70" />
              </div>

              <div className="space-y-3">
                {/* 1. My Resume */}
                <a
                  href={portfolioData.resume.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--pill-bg)] text-[var(--primary)]">
                      <FileText className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                        My Resume
                      </p>
                      <p className="text-sm font-semibold text-[var(--text)]">
                        {portfolioData.resume.label}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                {/* 2. Contact Me */}
                <a
                  href={`mailto:${portfolioData.email}`}
                  className="group flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--pill-bg)] text-[var(--secondary)]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                        Contact Me
                      </p>
                      <p className="truncate text-sm font-semibold text-[var(--text)]">
                        {portfolioData.email}
                      </p>
                    </div>
                  </div>
                </a>

                {/* 3. Publications / Google Scholar */}
                <a
                  href={portfolioData.scholarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--pill-bg)] text-[var(--accent-blush)]">
                      <GraduationCap className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                        Publications
                      </p>
                      <p className="text-sm font-semibold text-[var(--text)]">
                        Google Scholar Profile
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll-down indicator */}
        <div className="mt-12 flex justify-center lg:mt-16">
          <a
            href="#research"
            aria-label="Scroll to Research Experience"
            className="inline-flex flex-col items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
          >
            <span>Explore Research</span>
            <ArrowDown className="animate-scroll-bob h-4 w-4 text-[var(--primary)]" />
          </a>
        </div>
      </div>
    </section>
  );
}
