import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // 1. Profile
  await prisma.profile.deleteMany();
  const profile = await prisma.profile.create({
    data: {
      name: 'Emmanuel',
      title: 'Full Stack Engineer & AI Developer',
      headline: 'Construyendo experiencias digitales inmersivas y sistemas de IA escalables.',
      bio: 'Desarrollador de software especializado en el ecosistema TypeScript, Next.js, PostgreSQL y arquitecturas de Inteligencia Artificial. Me enfoco en rendimiento, código limpio y diseño centrado en el usuario, combinando interfaces interactivas de vanguardia con backends sólidos y seguros.',
      email: 'emmanuel.dev@example.com',
      location: 'Medellín, Colombia (Disponible Remoto)',
      avatarUrl: '/emmanuel.jpg',
      githubUrl: 'https://github.com',
      linkedinUrl: 'https://linkedin.com',
      twitterUrl: 'https://twitter.com',
      availableForHire: true,
      yearsExperience: 4
    }
  });
  console.log('✅ Profile created:', profile.name);

  // 2. Skills
  await prisma.skill.deleteMany();
  const skillsData = [
    // Frontend
    { name: 'TypeScript', category: 'Frontend', level: 95, icon: 'code', featured: true, order: 1 },
    { name: 'React 19 / Next.js', category: 'Frontend', level: 95, icon: 'layers', featured: true, order: 2 },
    { name: 'Tailwind CSS', category: 'Frontend', level: 90, icon: 'palette', featured: true, order: 3 },
    { name: 'WebGL & Canvas 2D/3D', category: 'Frontend', level: 85, icon: 'sparkles', featured: true, order: 4 },
    // Backend
    { name: 'Node.js & Express', category: 'Backend', level: 90, icon: 'server', featured: true, order: 5 },
    { name: 'Next.js API Routes / Server Actions', category: 'Backend', level: 95, icon: 'cpu', featured: true, order: 6 },
    { name: 'Prisma ORM', category: 'Backend', level: 92, icon: 'database', featured: true, order: 7 },
    { name: 'REST & GraphQL APIs', category: 'Backend', level: 88, icon: 'globe', featured: false, order: 8 },
    // Database
    { name: 'PostgreSQL', category: 'Database', level: 90, icon: 'database', featured: true, order: 9 },
    { name: 'Supabase', category: 'Database', level: 92, icon: 'shield', featured: true, order: 10 },
    { name: 'Redis', category: 'Database', level: 80, icon: 'zap', featured: false, order: 11 },
    // AI & Cloud
    { name: 'Google Gemini & LLMs Integration', category: 'AI & Data', level: 90, icon: 'bot', featured: true, order: 12 },
    { name: 'RAG & Context Grounding', category: 'AI & Data', level: 88, icon: 'brain', featured: true, order: 13 },
    { name: 'Docker & CI/CD', category: 'DevOps', level: 82, icon: 'box', featured: false, order: 14 },
    { name: 'Vercel & Cloudflare', category: 'DevOps', level: 88, icon: 'cloud', featured: false, order: 15 }
  ];

  await prisma.skill.createMany({
    data: skillsData
  });
  console.log(`✅ ${skillsData.length} Skills created`);

  // 3. Projects
  await prisma.project.deleteMany();
  const projectsData = [
    {
      title: 'Emmanuel AI & Assistant Cognitivo',
      slug: 'emmanuel-ai-assistant',
      description: 'Asistente de inteligencia artificial conversacional conectado a PostgreSQL en tiempo real con filtrado de seguridad, protección de datos y cero alucinaciones.',
      longDescription: 'Sistema de inteligencia artificial integrado en Next.js con grounding dinámico en base de datos PostgreSQL mediante Prisma y Supabase. Implementa rate limiting, consentimiento explícito del visitante para persistencia de datos y contexto dinámico sobre habilidades y proyectos.',
      coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
      tags: ['Next.js', 'TypeScript', 'Prisma', 'Supabase', 'Gemini AI', 'Tailwind CSS'],
      demoUrl: '#ai-assistant',
      repoUrl: 'https://github.com',
      featured: true,
      order: 1,
      status: 'completed'
    },
    {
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
      status: 'completed'
    },
    {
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
      status: 'completed'
    },
    {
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
      status: 'completed'
    }
  ];

  for (const proj of projectsData) {
    await prisma.project.create({ data: proj });
  }
  console.log(`✅ ${projectsData.length} Projects created`);

  // 4. Education
  await prisma.education.deleteMany();
  const educationData = [
    {
      institution: 'Universidad Nacional / Politécnico',
      degree: 'Ingeniería de Software / Sistemas Computacionales',
      fieldOfStudy: 'Ciencias de la Computación, Algoritmos y Arquitectura de Software',
      startDate: '2020',
      endDate: '2024',
      current: false,
      description: 'Especialización en desarrollo de software, diseño de bases de datos relacionales, estructuras de datos avanzadas e ingeniería web moderna.',
      order: 1
    },
    {
      institution: 'DeepLearning.AI & Google Cloud',
      degree: 'Especialización en Inteligencia Artificial y LLMs',
      fieldOfStudy: 'Large Language Models, Prompt Engineering & RAG',
      startDate: '2023',
      endDate: '2024',
      current: false,
      description: 'Formación avanzada en integración de APIs de modelos generativos, vector embeddings y desarrollo de agentes autónomos y asistentes contextuales.',
      order: 2
    }
  ];

  for (const edu of educationData) {
    await prisma.education.create({ data: edu });
  }
  console.log(`✅ ${educationData.length} Education items created`);

  console.log('✨ Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error during seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
