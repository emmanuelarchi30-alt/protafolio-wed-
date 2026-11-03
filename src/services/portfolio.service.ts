import { ProfileRepository } from '@/repositories/profile.repository';
import { ProjectRepository } from '@/repositories/project.repository';
import { SkillRepository } from '@/repositories/skill.repository';
import { EducationRepository } from '@/repositories/education.repository';
import type { Profile, Project, Skill, Education } from '@prisma/client';

export class PortfolioService {
  static async getFullPortfolioData(): Promise<{
    profile: Profile | null;
    projects: Project[];
    skillsByCategory: Record<string, Skill[]>;
    education: Education[];
  }> {
    try {
      const [profile, projects, skillsByCategory, education] = await Promise.all([
        ProfileRepository.getProfile(),
        ProjectRepository.getAllProjects(),
        SkillRepository.getSkillsByCategory(),
        EducationRepository.getAllEducation(),
      ]);

      if (profile && projects.length > 0) {
        return {
          profile,
          projects,
          skillsByCategory,
          education,
        };
      }

      // If database is empty, return initial fallback
      return this.getFallbackData();
    } catch (error) {
      console.warn('Database temporarily unreachable, using fallback portfolio data:', error);
      return this.getFallbackData();
    }
  }

  private static getFallbackData() {
    const fallbackProfile: Profile = {
      id: 'fallback-profile',
      name: 'Emmanuel',
      title: 'Full Stack Engineer & AI Solutions Developer',
      headline: 'Construyendo experiencias digitales inmersivas y sistemas de IA escalables.',
      bio: 'Desarrollador de software especializado en el ecosistema TypeScript, Next.js, PostgreSQL y arquitecturas de Inteligencia Artificial. Me enfoco en rendimiento, código limpio y diseño centrado en el usuario, combinando interfaces interactivas de vanguardia con backends sólidos y seguros.',
      email: 'emmanuel.dev@example.com',
      phone: null,
      location: 'Medellín, Colombia (Disponible Remoto)',
      avatarUrl: '/emmanuel.jpg',
      resumeUrl: null,
      githubUrl: 'https://github.com',
      linkedinUrl: 'https://linkedin.com',
      twitterUrl: 'https://twitter.com',
      availableForHire: true,
      yearsExperience: 4,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const fallbackProjects: Project[] = [
      {
        id: 'proj-1',
        title: 'Emmanuel AI & Assistant Cognitivo',
        slug: 'emmanuel-ai-assistant',
        description: 'Asistente de inteligencia artificial conversacional conectado a PostgreSQL en tiempo real con filtrado de seguridad, protección de datos y cero alucinaciones.',
        longDescription: 'Sistema de inteligencia artificial integrado en Next.js con grounding dinámico en base de datos PostgreSQL mediante Prisma y Supabase. Implementa rate limiting, consentimiento explícito del visitante para persistencia de datos y contexto dinámico sobre habilidades y proyectos.',
        coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
        tags: ['Next.js', 'TypeScript', 'Prisma', 'Supabase', 'Gemini AI', 'Tailwind CSS'],
        demoUrl: '#emmanuel-ai',
        repoUrl: 'https://github.com',
        featured: true,
        order: 1,
        status: 'completed',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'proj-2',
        title: 'Plataforma Cloud Analytics & FinTech',
        slug: 'cloud-analytics-fintech',
        description: 'Dashboard en tiempo real para análisis de métricas financieras y procesamiento de transacciones con visualizaciones interactivas.',
        longDescription: 'Arquitectura SaaS multitenant con procesamiento de datos en streaming, autenticación segura, control de acceso por roles y reportes analíticos de alta precisión construidos con React y PostgreSQL.',
        coverImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
        tags: ['TypeScript', 'Next.js', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'Recharts'],
        demoUrl: 'https://example.com',
        repoUrl: 'https://github.com',
        featured: true,
        order: 2,
        status: 'completed',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'proj-3',
        title: 'E-Commerce Headless & Inventario Realtime',
        slug: 'ecommerce-headless-realtime',
        description: 'Tienda digital de alto rendimiento con arquitectura modular, sincronización de inventario en vivo y pasarela de pago.',
        longDescription: 'Solución de comercio electrónico moderna optimizada para Core Web Vitals (puntuación 100), con base de datos distribuida en Supabase, caché en Redis y experiencia de usuario fluida y reactiva.',
        coverImage: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=1200&auto=format&fit=crop',
        tags: ['React', 'Next.js', 'Supabase', 'Stripe', 'Tailwind CSS', 'Zod'],
        demoUrl: 'https://example.com',
        repoUrl: 'https://github.com',
        featured: true,
        order: 3,
        status: 'completed',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'proj-4',
        title: 'WebGL Interactive Visualizer Suite',
        slug: 'webgl-interactive-visualizer',
        description: 'Colección de componentes y experimentos gráficos de alto impacto basados en shaders GLSL y físicas en 2D/3D.',
        longDescription: 'Implementación de efectos interactivos con WebGL2, shaders de fragmentos matemáticos de contorno topográfico, simulación de físicas con Matter.js y renderizado acelerado por hardware para la web.',
        coverImage: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1200&auto=format&fit=crop',
        tags: ['WebGL2', 'GLSL', 'Matter.js', 'TypeScript', 'Canvas API'],
        demoUrl: 'https://example.com',
        repoUrl: 'https://github.com',
        featured: false,
        order: 4,
        status: 'completed',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    const fallbackSkillsByCategory: Record<string, Skill[]> = {
      Frontend: [
        { id: 's1', name: 'TypeScript', category: 'Frontend', level: 95, icon: 'code', featured: true, order: 1, createdAt: new Date(), updatedAt: new Date() },
        { id: 's2', name: 'React 19 / Next.js', category: 'Frontend', level: 95, icon: 'layers', featured: true, order: 2, createdAt: new Date(), updatedAt: new Date() },
        { id: 's3', name: 'Tailwind CSS', category: 'Frontend', level: 90, icon: 'palette', featured: true, order: 3, createdAt: new Date(), updatedAt: new Date() },
        { id: 's4', name: 'WebGL & Canvas 2D/3D', category: 'Frontend', level: 85, icon: 'sparkles', featured: true, order: 4, createdAt: new Date(), updatedAt: new Date() },
      ],
      Backend: [
        { id: 's5', name: 'Node.js & Express', category: 'Backend', level: 90, icon: 'server', featured: true, order: 5, createdAt: new Date(), updatedAt: new Date() },
        { id: 's6', name: 'Next.js API Routes', category: 'Backend', level: 95, icon: 'cpu', featured: true, order: 6, createdAt: new Date(), updatedAt: new Date() },
        { id: 's7', name: 'Prisma ORM', category: 'Backend', level: 92, icon: 'database', featured: true, order: 7, createdAt: new Date(), updatedAt: new Date() },
      ],
      Database: [
        { id: 's8', name: 'PostgreSQL', category: 'Database', level: 90, icon: 'database', featured: true, order: 8, createdAt: new Date(), updatedAt: new Date() },
        { id: 's9', name: 'Supabase', category: 'Database', level: 92, icon: 'shield', featured: true, order: 9, createdAt: new Date(), updatedAt: new Date() },
      ],
      'AI & Data': [
        { id: 's10', name: 'Google Gemini & LLMs', category: 'AI & Data', level: 90, icon: 'bot', featured: true, order: 10, createdAt: new Date(), updatedAt: new Date() },
        { id: 's11', name: 'RAG & Context Grounding', category: 'AI & Data', level: 88, icon: 'brain', featured: true, order: 11, createdAt: new Date(), updatedAt: new Date() },
      ],
    };

    const fallbackEducation: Education[] = [
      {
        id: 'edu-1',
        institution: 'Universidad Nacional / Politécnico',
        degree: 'Ingeniería de Software / Sistemas Computacionales',
        fieldOfStudy: 'Ciencias de la Computación, Algoritmos y Arquitectura',
        startDate: '2020',
        endDate: '2024',
        current: false,
        description: 'Especialización en desarrollo de software, diseño de bases de datos relacionales, estructuras de datos avanzadas e ingeniería web moderna.',
        order: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'edu-2',
        institution: 'DeepLearning.AI & Google Cloud',
        degree: 'Especialización en Inteligencia Artificial y LLMs',
        fieldOfStudy: 'Large Language Models, Prompt Engineering & RAG',
        startDate: '2023',
        endDate: '2024',
        current: false,
        description: 'Formación avanzada en integración de APIs de modelos generativos, vector embeddings y desarrollo de agentes autónomos y asistentes contextuales.',
        order: 2,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    return {
      profile: fallbackProfile,
      projects: fallbackProjects,
      skillsByCategory: fallbackSkillsByCategory,
      education: fallbackEducation,
    };
  }
}
