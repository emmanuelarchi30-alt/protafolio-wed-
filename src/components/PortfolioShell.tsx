import React from 'react';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { WhatsAppIcon } from '@/components/Icons';
import type { Profile } from '@prisma/client';

interface PortfolioShellProps {
  profile: Profile | null;
  children: React.ReactNode;
}

export default function PortfolioShell({ profile, children }: PortfolioShellProps) {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-950 text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_top,rgba(14,116,144,0.12),transparent_38%),linear-gradient(180deg,#020617_0%,#0f172a_48%,#020617_100%)]"
      />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1 pt-20">{children}</main>
        <Footer profile={profile} />
      </div>

      <a
        href="https://wa.me/573233420309?text=Hola%20Emmanuel%2C%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20contactarte."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 rounded-full border border-emerald-300/30 bg-emerald-500 px-4 py-3 text-xs font-bold text-slate-950 shadow-2xl shadow-emerald-500/40 transition-all hover:scale-105 hover:bg-emerald-400 active:scale-95 group"
        aria-label="Escribir por WhatsApp"
      >
        <WhatsAppIcon className="h-5 w-5 text-slate-950 transition-transform group-hover:scale-110" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
