'use client';

import React from 'react';
import Image from 'next/image';
import { ExternalLink, FolderGit2, Star, Sparkles, Lock } from 'lucide-react';
import { GithubIcon } from '@/components/Icons';
import ElectricBorder from '@/components/reactbits/ElectricBorder';
import type { Project } from '@prisma/client';

interface ProjectsSectionProps {
  projects: Project[];
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section id="proyectos" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>PORTAFOLIO EN SUPABASE POSTGRESQL</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
          Proyectos Desarrollados
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
          Arquitecturas escalables, soluciones cloud y aplicaciones inteligentes construidas con código limpio y tecnologías de vanguardia.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        {projects.map((project, index) => {
          const isFeatured = project.featured;

          const CardContent = (
            <div className="h-full bg-slate-900/90 rounded-2xl overflow-hidden border border-slate-800/80 backdrop-blur-xl shadow-xl flex flex-col transition-all duration-300 hover:border-cyan-500/50 hover:shadow-cyan-500/10">
              {/* Project Image */}
              <div className="relative w-full h-48 sm:h-56 bg-slate-950 overflow-hidden group">
                {project.coverImage ? (
                  <Image
                    src={project.coverImage}
                    alt={project.title}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-slate-950 text-slate-700">
                    <FolderGit2 className="w-12 h-12" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />

                {isFeatured && (
                  <div className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[11px] font-semibold backdrop-blur-md">
                    <Star className="w-3 h-3 fill-amber-300 text-amber-300" />
                    <span>Destacado</span>
                  </div>
                )}

                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-wider font-mono text-cyan-400 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-800/50">
                    {project.status === 'completed' ? 'Completado' : 'En Desarrollo'}
                  </span>
                </div>
              </div>

              {/* Project Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2.5 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/60 font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-3 pt-3 border-t border-slate-800/80">
                    {project.demoUrl && project.demoUrl !== '#' && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Ver Demo</span>
                      </a>
                    )}
                    {project.repoUrl && project.repoUrl !== '#' ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>Repositorio</span>
                      </a>
                    ) : (
                      <span className="flex items-center gap-1 text-[11px] text-slate-500 font-mono bg-slate-950/60 px-2 py-1 rounded border border-slate-800">
                        <Lock className="w-3 h-3 text-slate-500" />
                        <span>Repositorio Privado</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );

          // Wrap featured projects in ElectricBorder for high-tech visual impact
          if (isFeatured) {
            return (
              <div key={project.id} className="w-full">
                <ElectricBorder
                  color="#38bdf8"
                  glowColor="#0284c7"
                  speed={0.9}
                  chaos={0.4}
                  spread={0.5}
                  thickness={1.5}
                  borderRadius={18}
                >
                  {CardContent}
                </ElectricBorder>
              </div>
            );
          }

          return <div key={project.id}>{CardContent}</div>;
        })}
      </div>
    </section>
  );
}
