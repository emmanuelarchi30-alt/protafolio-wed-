'use client';

import React from 'react';
import { Calendar, GraduationCap, Award, Sparkles } from 'lucide-react';
import type { Education } from '@prisma/client';

interface EducationSectionProps {
  education: Education[];
}

export default function EducationSection({ education }: EducationSectionProps) {
  return (
    <section id="educacion" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto z-10">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-mono mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>TRAYECTORIA ACADÉMICA Y CERTIFICACIONES</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
          Educación & Formación
        </h2>
        <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
          Formación técnica, tecnológica y especializada para crear soluciones digitales con criterio, responsabilidad y enfoque profesional.
        </p>
      </div>

      <div className="space-y-6 relative before:absolute before:inset-0 before:left-8 before:w-0.5 before:bg-gradient-to-b before:from-cyan-500 before:via-blue-500 before:to-transparent">
        {education.map((item, idx) => (
          <div
            key={item.id}
            className="relative flex items-start gap-6 group"
          >
            {/* Timeline icon */}
            <div className="relative z-10 w-16 h-16 rounded-2xl bg-slate-900 border border-slate-700/80 flex items-center justify-center text-cyan-400 group-hover:border-cyan-500 group-hover:scale-105 transition-all shadow-lg shrink-0">
              {idx === 0 ? <GraduationCap className="w-7 h-7" /> : <Award className="w-7 h-7" />}
            </div>

            {/* Card Content */}
            <div className="flex-1 bg-slate-900/80 rounded-2xl p-6 border border-slate-800/80 backdrop-blur-xl shadow-lg group-hover:border-slate-700/80 transition-all">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                  {item.degree}
                </h3>
                <div className="flex items-center gap-1.5 text-xs font-mono text-cyan-400/90 bg-cyan-950/60 px-2.5 py-1 rounded-md border border-cyan-800/40 w-fit">
                  <Calendar className="w-3 h-3" />
                  <span>
                    {item.startDate === item.endDate
                      ? item.startDate
                      : `${item.startDate} — ${item.current ? 'Presente' : item.endDate || 'Actualidad'}`}
                  </span>
                </div>
              </div>

              <div className="text-sm font-semibold text-slate-300 mb-2">
                {item.institution}
                <span className="text-slate-500 mx-2">•</span>
                <span className="text-slate-400 font-normal">{item.fieldOfStudy}</span>
              </div>

              {item.description && (
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  {item.description}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
