'use client';

import React from 'react';
import Image from 'next/image';
import { ShieldCheck, Database, Bot } from 'lucide-react';
import type { Profile } from '@prisma/client';

interface FooterProps {
  profile: Profile | null;
}

export default function Footer({ profile }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-slate-800/80 bg-slate-950/90 backdrop-blur-md py-12 px-4 sm:px-6 lg:px-8 z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        {/* Brand & info */}
        <div>
          <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
            <div className="relative w-7 h-7 rounded-full overflow-hidden border border-cyan-400/70 bg-slate-900">
              <Image
                src={profile?.avatarUrl || '/emmanuel.jpg'}
                alt={profile?.name || 'Emmanuel'}
                fill
                sizes="28px"
                className="object-cover object-center"
              />
            </div>
            <span className="text-white font-bold tracking-tight text-base">
              {profile?.name || 'Emmanuel'}
            </span>
          </div>
          <p className="text-xs text-slate-400 max-w-sm">
            Full Stack & AI Engineer. Construyendo experiencias interactivas y arquitecturas robustas.
          </p>
        </div>

        {/* Stack Highlights */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] font-mono text-slate-400">
          <span className="flex items-center gap-1.5 bg-slate-900 px-3 py-1.5 rounded-full border border-slate-800">
            <Database className="w-3.5 h-3.5 text-cyan-400" />
            <span>Supabase PostgreSQL + Prisma</span>
          </span>
          <span className="flex items-center gap-1.5 bg-slate-900 px-3 py-1.5 rounded-full border border-slate-800">
            <Bot className="w-3.5 h-3.5 text-indigo-400" />
            <span>Archie AI Grounded</span>
          </span>
          <span className="flex items-center gap-1.5 bg-slate-900 px-3 py-1.5 rounded-full border border-slate-800">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Consent & Privacy Guard</span>
          </span>
        </div>

        {/* Copyright */}
        <div className="text-xs text-slate-500 font-mono">
          © {currentYear} Emmanuel. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
