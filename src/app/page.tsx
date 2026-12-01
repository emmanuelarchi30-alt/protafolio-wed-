import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ProjectsSection from '@/components/ProjectsSection';
import SkillsSection from '@/components/SkillsSection';
import EmmanuelAIChat from '@/components/EmmanuelAIChat';
import EducationSection from '@/components/EducationSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import Topography from '@/components/reactbits/Topography';
import { WhatsAppIcon } from '@/components/Icons';
import { PortfolioService } from '@/services/portfolio.service';

export const revalidate = 60; // ISR cache revalidation every minute

export default async function Home() {
  const { profile, projects, skillsByCategory, education } = await PortfolioService.getFullPortfolioData();

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* Background: WebGL Topography component from React Bits */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-45 overflow-hidden">
        <Topography
          color="#0284c7"
          lineCount={24}
          lineWidth={1.1}
          elevation={1.1}
          foreground={0.25}
          tilt={35}
          speed={0.15}
          direction="forward"
          glow={0.5}
          depthOfField={0.35}
          fog={0.4}
          mouseInteraction={true}
          hoverEffect="lift"
          clickEffect="pulse"
        />
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        
        <main className="flex-1">
          <HeroSection profile={profile} />
          <ProjectsSection projects={projects} />
          <SkillsSection skillsByCategory={skillsByCategory} />
          <EmmanuelAIChat />
          <EducationSection education={education} />
          <ContactSection profile={profile} />
        </main>

        <Footer profile={profile} />
      </div>

      {/* Floating WhatsApp Action Button */}
      <a
        href="https://wa.me/573233420309?text=Hola%20Emmanuel%2C%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20contactarte."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-2xl shadow-emerald-500/40 hover:scale-105 active:scale-95 transition-all group border border-emerald-300/30"
        aria-label="Escribir por WhatsApp"
      >
        <WhatsAppIcon className="w-5 h-5 text-slate-950 group-hover:scale-110 transition-transform" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
