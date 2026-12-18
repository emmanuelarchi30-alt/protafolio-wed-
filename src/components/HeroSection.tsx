'use client';

import React from 'react';
import Image from 'next/image';
import { Bot, ArrowRight, MapPin, Code2, Database, Layers3, ShieldCheck } from 'lucide-react';
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from '@/components/Icons';
import type { Profile } from '@prisma/client';

interface HeroSectionProps {
  profile: Profile | null;
}

export default function HeroSection({ profile }: HeroSectionProps) {
  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 flex flex-col justify-center items-center overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 flex flex-col items-center text-center">
        
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium mb-6 backdrop-blur-sm animate-pulse">
          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
          <span>{profile?.availableForHire ? 'Disponible para nuevos proyectos' : 'Full Stack & AI Engineer'}</span>
          <span className="text-slate-500">•</span>
          <span className="text-slate-400 flex items-center gap-1">
            <MapPin className="w-3 h-3 text-slate-400" />
            {profile?.location || 'Remoto'}
          </span>
        </div>

        {/* Profile Avatar with subtle glow */}
        <div className="relative mb-6 group">
          <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-600 opacity-60 blur-md group-hover:opacity-90 transition-opacity"></div>
          <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-cyan-400/80 shadow-2xl bg-slate-900">
            <Image
              src={profile?.avatarUrl || '/emmanuel.jpg'}
              alt={profile?.name || 'Emmanuel'}
              fill
              className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
              priority
            />
          </div>
        </div>

        {/* Professional hero heading */}
        <div className="w-full max-w-3xl my-2">
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-white">
            {profile?.name || 'Emmanuel'}
          </h1>
        </div>

        {/* Subtitle / Headline */}
        <h2 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-cyan-300 via-sky-200 to-indigo-300 bg-clip-text text-transparent max-w-3xl mb-4 font-mono">
          {profile?.title || 'Full Stack Engineer & AI Solutions Developer'}
        </h2>

        <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed mb-8">
          {profile?.bio ||
            'Desarrollo aplicaciones de alto impacto con arquitecturas modernas, combinando Next.js, TypeScript, PostgreSQL y sistemas avanzados de Inteligencia Artificial.'}
        </p>

        {/* Call to action buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-14">
          <a
            href="#archie-ai"
            className="flex items-center gap-2.5 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 text-white font-semibold text-sm shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:brightness-110 active:scale-95 transition-all"
          >
            <Bot className="w-4 h-4 text-white animate-bounce" />
            <span>Consultar con Archie AI</span>
            <ArrowRight className="w-4 h-4 text-white/80" />
          </a>

          <a
            href="#proyectos"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 font-medium text-sm border border-slate-700/80 shadow-md backdrop-blur-sm transition-all"
          >
            <span>Ver Proyectos</span>
          </a>

          {profile?.githubUrl && (
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/80 transition-all"
              aria-label="GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
          )}

          {profile?.linkedinUrl && (
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/80 transition-all"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
          )}

          {/* WhatsApp Direct Link */}
          <a
            href="https://wa.me/573233420309?text=Hola%20Emmanuel%2C%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20contactarte."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3.5 py-3 rounded-xl bg-emerald-950/40 hover:bg-emerald-900/60 text-emerald-400 hover:text-emerald-300 border border-emerald-500/40 hover:border-emerald-400 transition-all shadow-lg shadow-emerald-500/10 group active:scale-95"
            aria-label="WhatsApp"
            title="Escribir por WhatsApp (+57 323 342 0309)"
          >
            <WhatsAppIcon className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-semibold">WhatsApp</span>
          </a>
        </div>

        {/* Professional stack summary */}
        <div className="w-full max-w-4xl pt-4">
          <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.2em] text-slate-500 mb-4">
            <span className="h-px w-8 bg-slate-700" />
            <span>Stack principal</span>
            <span className="h-px w-8 bg-slate-700" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Frontend', detail: 'React + Next.js', Icon: Code2 },
              { label: 'Backend', detail: 'Node.js + APIs', Icon: Layers3 },
              { label: 'Datos', detail: 'PostgreSQL + Prisma', Icon: Database },
              { label: 'Calidad', detail: 'Arquitectura limpia', Icon: ShieldCheck },
            ].map(({ label, detail, Icon }) => (
              <div key={label} className="rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-4 text-left shadow-sm">
                <Icon className="w-4 h-4 text-cyan-400 mb-3" />
                <p className="text-sm font-semibold text-white">{label}</p>
                <p className="text-[11px] text-slate-400 mt-1">{detail}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
