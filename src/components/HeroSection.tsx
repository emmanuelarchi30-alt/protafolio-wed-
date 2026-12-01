'use client';

import React from 'react';
import Image from 'next/image';
import { Bot, ArrowRight, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from '@/components/Icons';
import ParticleText from '@/components/reactbits/ParticleText';
import FolderFloat from '@/components/reactbits/FolderFloat';
import type { Profile } from '@prisma/client';

interface HeroSectionProps {
  profile: Profile | null;
}

export default function HeroSection({ profile }: HeroSectionProps) {
  const folderItems = [
    { label: '⚡ TypeScript & Next.js 16', value: 'stack-ts' },
    { label: '🐘 PostgreSQL & Supabase', value: 'stack-pg' },
    { label: '🤖 Archie AI Asistente', value: 'stack-ai' },
    { label: '📐 Clean Architecture & Prisma', value: 'stack-arch' },
    { label: '🎨 WebGL & React Bits', value: 'stack-webgl' },
  ];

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

        {/* ParticleText Hero Title Component */}
        <div className="w-full max-w-2xl h-36 sm:h-44 relative flex items-center justify-center my-2">
          <ParticleText
            text={profile?.name || 'Emmanuel'}
            fontSize="clamp(3rem, 10vw, 5.5rem)"
            fontWeight={900}
            highlightColor="#00f2fe"
            color="#f8fafc"
            density={4}
            particleSize={2.2}
            pointerRepel={45}
            repelRadius={130}
            glow={true}
          />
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

        {/* React Bits Component: FolderFloat for "Mis Archivos & Notas" */}
        <div className="w-full flex flex-col items-center justify-center py-6">
          <div className="text-xs font-mono uppercase tracking-wider text-cyan-400/80 mb-3 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Explora mis archivos interactivos (React Bits Physics)</span>
          </div>

          <div className="relative pt-6 pb-2">
            <FolderFloat
              items={folderItems}
              label="Archivos de Emmanuel"
              sublabel="5 módulos clave"
              trigger="hover"
              physics={true}
              drift={0.6}
              folderColor="#0f172a"
              frontColor="#1e293b"
              paperColor="#f1f5f9"
              itemColor="#0284c7"
              itemTextColor="#ffffff"
              labelColor="#38bdf8"
              width={230}
              height={150}
              radius={14}
              spread={180}
            />
          </div>
        </div>

      </div>
    </section>
  );
}
