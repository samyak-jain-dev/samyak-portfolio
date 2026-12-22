"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ParticipationSection from "@/components/ParticipationSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import GitHubSection from "@/components/GitHubSection";
import ContactFooter from "@/components/ContactFooter";
import AiAssistantDrawer from "@/components/AiAssistantDrawer";

export default function PortfolioClient() {
  const [assistantOpen, setAssistantOpen] = useState(false);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#7f22fe] focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar onOpenAssistant={() => setAssistantOpen(true)} />

      <main id="main-content">
        <HeroSection onOpenAssistant={() => setAssistantOpen(true)} />
        <ParticipationSection />
        <SkillsSection />
        <ProjectsSection />
        <GitHubSection />
      </main>

      <ContactFooter onOpenAssistant={() => setAssistantOpen(true)} />

      <AiAssistantDrawer
        open={assistantOpen}
        onClose={() => setAssistantOpen(false)}
      />
    </>
  );
}
