import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // 1. Profile
  await prisma.profile.deleteMany();
  const profile = await prisma.profile.create({
    data: {
      name: 'Emmanuel',
      title: 'Desarrollador de Software Full Stack',
      headline: 'Construyo soluciones web escalables, funcionales y listas para producción.',
      bio: 'Desarrollador de software Full Stack formado en RIWI S.A.S, con experiencia en el ecosistema TypeScript, React, Next.js, Node.js y PostgreSQL. Trabajo con despliegues en AWS y entornos Linux, macOS y Windows. Me enfoco en código limpio, rendimiento, buenas prácticas y soluciones centradas en las necesidades del negocio.',
      email: 'emmanuelarchi30@gmail.com',
      location: 'Medellín, Colombia (Disponible Remoto)',
      avatarUrl: '/emmanuel.jpg',
      githubUrl: 'https://github.com/emmanuelarchi30-alt',
      linkedinUrl: 'https://linkedin.com',
      twitterUrl: null,
      availableForHire: true,
      yearsExperience: 4
    }
  });
  console.log('✅ Profile created:', profile.name, profile.email);

  // 2. Skills
  await prisma.skill.deleteMany();
  const skillsData = [
    // Frontend
    { name: 'TypeScript', category: 'Frontend', level: 95, icon: 'code', featured: true, order: 1 },
    { name: 'React 19 / Next.js', category: 'Frontend', level: 95, icon: 'layers', featured: true, order: 2 },
    { name: 'Tailwind CSS', category: 'Frontend', level: 92, icon: 'palette', featured: true, order: 3 },
    { name: 'WebGL & Canvas 2D/3D', category: 'Frontend', level: 86, icon: 'sparkles', featured: true, order: 4 },
    // Backend
    { name: 'Node.js & Express', category: 'Backend', level: 90, icon: 'server', featured: true, order: 5 },
    { name: 'Next.js API Routes / Server Actions', category: 'Backend', level: 95, icon: 'cpu', featured: true, order: 6 },
    { name: 'Prisma ORM', category: 'Backend', level: 94, icon: 'database', featured: true, order: 7 },
    { name: 'REST & GraphQL APIs', category: 'Backend', level: 88, icon: 'globe', featured: false, order: 8 },
    // Database
    { name: 'PostgreSQL', category: 'Database', level: 92, icon: 'database', featured: true, order: 9 },
    { name: 'Supabase', category: 'Database', level: 94, icon: 'shield', featured: true, order: 10 },
    { name: 'Redis', category: 'Database', level: 82, icon: 'zap', featured: false, order: 11 },
    // AI & Cloud
    { name: 'Google Gemini & LLMs Integration', category: 'AI & Data', level: 92, icon: 'bot', featured: true, order: 12 },
    { name: 'Claude Vision & Computer Vision', category: 'AI & Data', level: 90, icon: 'sparkles', featured: true, order: 13 },
    { name: 'RAG & Context Grounding', category: 'AI & Data', level: 88, icon: 'brain', featured: true, order: 14 },
    { name: 'Docker & CI/CD', category: 'DevOps', level: 82, icon: 'box', featured: false, order: 15 },
    { name: 'AWS: despliegue y servicios cloud', category: 'DevOps', level: 84, icon: 'cloud', featured: true, order: 16 },
    { name: 'Vercel & Cloudflare', category: 'DevOps', level: 90, icon: 'cloud', featured: false, order: 17 },
    { name: 'Linux', category: 'Entornos de trabajo', level: 88, icon: 'terminal', featured: true, order: 18 },
    { name: 'macOS', category: 'Entornos de trabajo', level: 84, icon: 'monitor', featured: false, order: 19 },
    { name: 'Windows', category: 'Entornos de trabajo', level: 90, icon: 'monitor', featured: false, order: 20 }
  ];

  await prisma.skill.createMany({
    data: skillsData
  });
  console.log(`✅ ${skillsData.length} Skills created`);

  // 3. Projects (Real projects provided by user)
  await prisma.project.deleteMany();
  const projectsData = [
    {
      title: 'coSpace - Gestión de Coworking & Espacios Colaborativos',
      slug: 'cospace-aws',
      description: 'Plataforma SaaS para administración y reserva de espacios de coworking en tiempo real, desplegada en infraestructura cloud de AWS.',
      longDescription: 'Sistema integral de gestión de espacios colaborativos y oficinas compartidas desplegado en Amazon Web Services (AWS). Cuenta con reserva de salas en tiempo real, gestión de membresías, panel de control administrativo y arquitectura cloud de alta disponibilidad.',
      coverImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop',
      tags: ['AWS', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
      demoUrl: 'https://cospace.archi.coderhivex.com',
      repoUrl: 'https://github.com/emmanuelarchi30-alt/coSpace.git',
      featured: true,
      order: 1,
      status: 'completed'
    },
    {
      title: 'Omega Complex - Plataforma Deportiva & Reservas',
      slug: 'omega-complex',
      description: 'Plataforma integral de gestión deportiva, reservas en tiempo real multi-zona, control de acceso por código QR y pagos automatizados con Stripe.',
      longDescription: 'Desarrollado con arquitectura escalable en Next.js, TypeScript, PostgreSQL y Prisma ORM. Cuenta con pasarela de pagos con Stripe checkout, validaciones robustas con Zod, control de sesiones seguro y sistema de pases por QR único con verificación de acceso.',
      coverImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop',
      tags: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Stripe', 'Zod', 'Tailwind CSS'],
      demoUrl: 'https://omegacomplex.coderhivex.com/servicios',
      repoUrl: 'https://github.com/LaoraSad/omegaComplex.git',
      featured: true,
      order: 2,
      status: 'completed'
    },
    {
      title: 'Wareflow - Optimización Logística & Visión 3D',
      slug: 'wareflow-3d-logistics',
      description: 'Sistema de analítica y optimización de bodegas y almacenes utilizando IA (Claude Vision) y gemelos digitales interactivos en 3D.',
      longDescription: 'Plataforma full stack para gestión logística y almacenamiento inteligente. Incluye análisis asistido por modelos de visión multimodal de planos de distribución, representación 3D en tiempo real con canvas interactivo, backend en Supabase y procesamiento de imágenes de alta fidelidad.',
      coverImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop',
      tags: ['React', 'Next.js', 'Supabase', 'Claude Vision', '3D Canvas', 'Tailwind CSS'],
      demoUrl: 'https://wareflow-app-beige.vercel.app',
      repoUrl: 'https://github.com/emmanuelarchi30-alt/wareflow.git',
      featured: true,
      order: 3,
      status: 'completed'
    },
    {
      title: 'Plum Debi - Plataforma Web Interactiva',
      slug: 'plum-debi',
      description: 'Aplicación web interactiva de alto rendimiento con diseño moderno, experiencia de usuario fluida y arquitectura optimizada para producción.',
      longDescription: 'Solución web moderna desarrollada a medida para presentación dinámica de productos y servicios. Construida con TypeScript y diseño responsivo ultra rápido optimizado para Core Web Vitals. Repositorio privado comercial.',
      coverImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
      tags: ['TypeScript', 'React', 'Tailwind CSS', 'Responsive UI', 'Privado'],
      demoUrl: 'https://plum-debi-9.tiiny.site/',
      repoUrl: null,
      featured: true,
      order: 4,
      status: 'completed'
    },
    {
      title: 'Fundación Color Esperanza JVM - Plataforma Institucional',
      slug: 'fundacion-color-esperanza-jvm',
      description: 'Plataforma institucional para visibilizar la labor social de la Fundación Color Esperanza JVM en Candelaria, Atlántico, y conectar a la comunidad con sus programas y proyectos.',
      longDescription: 'Sitio web institucional enfocado en nutrición infantil, educación, acompañamiento familiar y transparencia. Presenta los programas sociales, proyectos prioritarios, opciones de donación, voluntariado y canales de contacto de la fundación.',
      coverImage: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?q=80&w=1200&auto=format&fit=crop',
      tags: ['Next.js', 'TypeScript', 'Responsive UI', 'Donaciones', 'Transparencia'],
      demoUrl: 'https://fundacionesperanzajvm.page',
      repoUrl: null,
      featured: true,
      order: 5,
      status: 'completed'
    }
  ];

  for (const proj of projectsData) {
    await prisma.project.create({ data: proj });
  }
  console.log(`✅ ${projectsData.length} Real Projects created`);

  // 4. Education
  await prisma.education.deleteMany();
  const educationData = [
    {
      institution: 'SENA',
      degree: 'Técnico en Conservación de los Recursos Naturales',
      fieldOfStudy: 'Formación técnica',
      startDate: '2026',
      endDate: '2026',
      current: false,
      description: 'Formación técnica enfocada en la conservación, protección y manejo responsable de los recursos naturales.',
      order: 1
    },
    {
      institution: 'SENA',
      degree: 'Tecnólogo en Prevención y Control Ambiental',
      fieldOfStudy: 'Formación tecnológica',
      startDate: '2026',
      endDate: '2027',
      current: false,
      description: 'Formación tecnológica en prevención, seguimiento y control de impactos ambientales.',
      order: 2
    },
    {
      institution: 'RIWI S.A.S',
      degree: 'Desarrollador de Software Full Stack',
      fieldOfStudy: 'Desarrollo web frontend, backend y despliegue de aplicaciones',
      startDate: '2026',
      endDate: '2027',
      current: false,
      description: 'Formación práctica en desarrollo de productos digitales, trabajo colaborativo, metodologías ágiles, bases de datos, APIs y despliegue de aplicaciones en la nube.',
      order: 3
    }
  ];

  for (const edu of educationData) {
    await prisma.education.create({ data: edu });
  }
  console.log(`✅ ${educationData.length} Education items created`);

  console.log('✨ Seed completed successfully with real user data!');
}

main()
  .catch((e) => {
    console.error('❌ Error during seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
