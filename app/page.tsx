import { CreativeSection } from "@/components/CreativeSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { PublicationTimeline } from "@/components/PublicationTimeline";
import { ResearchTimeline } from "@/components/ResearchTimeline";
import { SkillsSection } from "@/components/SkillsSection";

export default function HomePage() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[var(--surface-elevated)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--text)]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="relative">
        <HeroSection />
        <ResearchTimeline />
        <PublicationTimeline />
        <SkillsSection />
        <CreativeSection />
      </main>

      <Footer />
    </>
  );
}
