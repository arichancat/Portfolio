import React from "react";
import { Brain, Lock, MessageSquareText, ShieldCheck, Wrench } from "lucide-react";
import { skillCategories, type SkillCategory } from "@/data/skills";
import { HandDrawnFlower } from "./DecorativeElements";
import { RevealOnScroll } from "./RevealOnScroll";

function CategoryIcon({ name }: { name: SkillCategory["iconName"] }) {
  switch (name) {
    case "shield":
      return <ShieldCheck className="h-4 w-4 text-[var(--primary)]" />;
    case "lock":
      return <Lock className="h-4 w-4 text-[var(--secondary)]" />;
    case "brain":
      return <Brain className="h-4 w-4 text-[var(--accent-blush)]" />;
    case "message":
      return <MessageSquareText className="h-4 w-4 text-[var(--primary)]" />;
    case "wrench":
      return <Wrench className="h-4 w-4 text-[var(--secondary)]" />;
  }
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="snap-section relative px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <RevealOnScroll>
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--secondary)]">
              <HandDrawnFlower className="h-4 w-4 text-[var(--primary)]" />
              <span>Research &amp; Engineering Toolkit</span>
            </div>
            <h2
              id="skills-heading"
              className="font-display text-4xl font-semibold tracking-tight text-[var(--text)] sm:text-5xl"
            >
              Technical Skills
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              Methods, domains, and tools applied across AI safety,
              privacy-preserving ML, clinical NLP, and scientific modeling.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((group, idx) => (
            <RevealOnScroll key={group.id} delayMs={idx * 60}>
              <div className="flex h-full flex-col rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow-soft)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] sm:p-6">
                <div className="mb-4 flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[var(--pill-bg)]">
                    <CategoryIcon name={group.iconName} />
                  </span>
                  <h3 className="font-display text-xl font-semibold text-[var(--text)]">
                    {group.category}
                  </h3>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill}>
                      <span className="inline-block rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-1 text-xs font-medium text-[var(--text)] transition-colors duration-200 hover:border-[var(--primary)] hover:bg-[var(--pill-bg)]">
                        {skill}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
