'use client';

import React from 'react';
import { Cpu, Database, Layout, Server, Sparkles, Wrench } from 'lucide-react';
import type { Skill } from '@prisma/client';

interface SkillsSectionProps {
  skillsByCategory: Record<string, Skill[]>;
}

export default function SkillsSection({ skillsByCategory }: SkillsSectionProps) {
  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'frontend':
        return Layout;
      case 'backend':
        return Server;
      case 'database':
        return Database;
      case 'ai & data':
      case 'ai':
        return Cpu;
      default:
        return Wrench;
    }
  };

  return (
    <section id="habilidades" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-mono mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>STACK TÉCNICO Y COMPETENCIAS</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
          Habilidades & Tecnologías
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
          Conocimientos para desarrollar, integrar y desplegar productos digitales: frontend, backend, datos, cloud y entornos de trabajo.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(skillsByCategory).map(([category, skills]) => {
          const CategoryIcon = getCategoryIcon(category);

          return (
            <div
              key={category}
              className="bg-slate-900/80 rounded-2xl p-6 border border-slate-800/80 backdrop-blur-xl shadow-lg hover:border-slate-700/80 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-5 pb-3 border-b border-slate-800/80">
                  <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                    <CategoryIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">{category}</h3>
                    <span className="text-xs text-slate-400 font-mono">
                      {skills.length} tecnologías
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  {skills.map((skill) => (
                    <div key={skill.id} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-slate-200">{skill.name}</span>
                        <span className="font-mono text-cyan-400 font-semibold">{skill.level}%</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500 transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
