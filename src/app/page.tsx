"use client";

import { useState } from "react";
import { portfolioData } from "@/content/profile";
import { Locale } from "@/types/portfolio";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExperienceAndSkills } from "@/components/sections/ExperienceAndSkills";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  const [locale, setLocale] = useState<Locale>("es");
  const content = portfolioData[locale];

  const toggleLocale = () => {
    setLocale((prev) => (prev === "es" ? "en" : "es"));
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar content={content} locale={locale} onToggleLocale={toggleLocale} />

      <main className="flex-1">
        <Hero content={content} />
        <ProjectsSection section={content.projectsSection} />
        <ExperienceAndSkills
          experience={content.experienceSection}
          skills={content.skillsSection}
          certifications={content.certificationsSection}
        />
        <ContactSection section={content.contactSection} social={content.social} />
      </main>

      <footer className="border-t border-zinc-800/80 py-8 text-center font-mono text-xs text-zinc-500">
        <p>
          © {new Date().getFullYear()} {content.hero.name} · Next.js + TypeScript + Security-by-Design
        </p>
      </footer>
    </div>
  );
}