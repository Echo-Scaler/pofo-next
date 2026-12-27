import React from 'react';

import { ExperienceTimeline } from '@/components/ExperienceTimeline';
import { Footer } from '@/components/Footer';
import { HeroSection } from '@/components/HeroSection';
import { Navbar } from '@/components/Navbar';
import { ProjectsShowcase } from '@/components/ProjectsShowcase';
import { SkillsAndCerts } from '@/components/SkillsAndCerts';
import { WritingAndContact } from '@/components/WritingAndContact';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <ExperienceTimeline />
        <ProjectsShowcase />
        <SkillsAndCerts />
        <WritingAndContact />
      </main>
      <Footer />
    </div>
  );
}
