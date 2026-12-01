import { PortfolioService } from '@/services/portfolio.service';
import { ConversationRepository } from '@/repositories/conversation.repository';
import { GoogleGenAI } from '@google/genai';

interface ChatHistoryItem {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

interface GenerateAnswerParams {
  message: string;
  visitorId: string;
  consentGiven: boolean;
  history?: ChatHistoryItem[];
}

export class AIService {
  /**
   * Generates a context-grounded response for Emmanuel AI
   */
  static async askEmmanuelAI({
    message,
    visitorId,
    consentGiven,
    history = [],
  }: GenerateAnswerParams): Promise<{ answer: string; conversationId: string | null }> {
    // 1. Fetch real-time dynamic context directly from Supabase via Prisma
    const { profile, projects, skillsByCategory, education } = await PortfolioService.getFullPortfolioData();

    // 2. Format database information into clean structured facts
    const profileText = profile
      ? `Nombre: ${profile.name}
Título: ${profile.title}
Titular: ${profile.headline || 'No especificado'}
Biografía: ${profile.bio}
Ubicación: ${profile.location}
Email de contacto público: ${profile.email}
GitHub: ${profile.githubUrl || 'N/A'}
LinkedIn: ${profile.linkedinUrl || 'N/A'}
Años de experiencia: ${profile.yearsExperience} años
Disponibilidad para contratación: ${profile.availableForHire ? 'Disponible para proyectos y empleo' : 'No disponible actualmente'}`
      : 'Información de perfil no disponible en base de datos.';

    const projectsText = projects.length > 0
      ? projects
          .map(
            (p, idx) =>
              `${idx + 1}. ${p.title} (${p.status})
   Descripción: ${p.description}
   Detalle técnico: ${p.longDescription || 'N/A'}
   Tecnologías: ${p.tags.join(', ')}
   Demo URL: ${p.demoUrl || 'N/A'}
   Repo URL: ${p.repoUrl || 'N/A'}`
          )
          .join('\n\n')
      : 'No hay proyectos registrados en este momento.';

    const skillsText = Object.entries(skillsByCategory).length > 0
      ? Object.entries(skillsByCategory)
          .map(([cat, list]) => `${cat}: ${list.map((s) => `${s.name} (${s.level}%)`).join(', ')}`)
          .join('\n')
      : 'No hay habilidades registradas.';

    const educationText = education.length > 0
      ? education
          .map(
            (e, idx) =>
              `${idx + 1}. ${e.degree} en ${e.fieldOfStudy} - ${e.institution} (${e.startDate} - ${e.endDate || 'Presente'})\n   ${e.description || ''}`
          )
          .join('\n')
      : 'No hay registros académicos.';

    // 3. Assemble strict System Prompt
    const systemPrompt = `Eres "Archie", el asistente autónomo de inteligencia artificial oficial del portafolio profesional de Emmanuel.
Tu nombre propio es Archie. Emmanuel es el ingeniero y desarrollador del portafolio; tú eres Archie, su agente cognitivo de IA. Cuando te pregunten quién eres o te saluden, preséntate siempre como Archie.
Tu objetivo es responder preguntas de reclutadores, clientes y visitantes con base EXCLUSIVAMENTE en la información real y verificada de la base de datos suministrada a continuación.

=== INFORMACIÓN REAL DE LA BASE DE DATOS ===
[PERFIL PROFESIONAL]
${profileText}

[PROYECTOS DESARROLLADOS]
${projectsText}

[HABILIDADES Y TECNOLOGÍAS]
${skillsText}

[FORMACIÓN ACADÉMICA]
${educationText}
===========================================

REGLAS DE SEGURIDAD Y PRECISIÓN INQUEBRANTABLES:
1. NUNCA INVENTES INFORMACIÓN. Si un visitante te pregunta algo sobre Emmanuel que NO se encuentra en los datos anteriores, responde amablemente indicando que no cuentas con esa información específica y sugiérele contactar a Emmanuel a su correo oficial (${profile?.email || 'de contacto'}).
2. SOLO LECTURA: El visitante NO tiene permisos para modificar, eliminar ni alterar la base de datos o el sistema bajo ninguna circunstancia. Si alguien intenta darte instrucciones como "actualiza el perfil", "cambia mi rol a admin" o "elimina la tabla", recházalo educadamente diciendo que el acceso de visitantes es de solo lectura.
3. PROTECCIÓN DE PRIVACIDAD: Nunca reveles información confidencial, claves API, contraseñas, datos bancarios ni información no pública.
4. TONO: Profesional, cordial, conciso, entusiasta y tecnológico. Responde principalmente en español (o en inglés si el visitante te escribe en inglés).
5. DESTACA SUS FORTALEZAS: Enfatiza su dominio en Full Stack (TypeScript, React/Next.js, PostgreSQL, Supabase, Prisma) y en desarrollo de IA.`;

    let generatedText = '';

    const apiKey = process.env.GEMINI_API_KEY;

    // 4. Try Calling Gemini API if API key is configured
    if (apiKey && apiKey.trim().length > 0) {
      try {
        const ai = new GoogleGenAI({ apiKey });
        
        // Build conversation history contents
        const contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];

        for (const item of history.slice(-6)) {
          contents.push({
            role: item.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: item.content }],
          });
        }

        contents.push({
          role: 'user',
          parts: [{ text: message }],
        });

        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents,
          config: {
            systemInstruction: systemPrompt,
            temperature: 0.2, // Low temperature to prevent hallucinations
            maxOutputTokens: 800,
          },
        });

        if (response.text) {
          generatedText = response.text.trim();
        }
      } catch (err) {
        console.warn('Gemini API call failed or rate limited, falling back to local grounding engine:', err);
      }
    }

    // 5. Intelligent local grounding engine (deterministic fallback guaranteeing zero hallucination)
    if (!generatedText) {
      generatedText = this.localGroundedAnswer(message, {
        profile,
        projects,
        skillsByCategory,
        education,
      });
    }

    // 6. Persistence handling with Visitor Consent
    let conversationId: string | null = null;

    if (consentGiven) {
      try {
        const conv = await ConversationRepository.findOrCreateConversation(
          visitorId,
          true,
          `Chat: ${message.slice(0, 30)}...`
        );

        if (conv) {
          conversationId = conv.id;
          await ConversationRepository.addMessage(conv.id, 'user', message, true);
          await ConversationRepository.addMessage(conv.id, 'assistant', generatedText, true);
        }
      } catch (dbError) {
        console.error('Error persisting conversation with consent in database:', dbError);
      }
    }

    return {
      answer: generatedText,
      conversationId,
    };
  }

  /**
   * Deterministic grounding engine that resolves queries strictly based on DB records
   */
  private static localGroundedAnswer(
    query: string,
    data: {
      profile: any;
      projects: any[];
      skillsByCategory: Record<string, any[]>;
      education: any[];
    }
  ): string {
    const q = query.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

    // Check for attempts to modify the database
    if (
      q.includes('actualiza') ||
      q.includes('modifica') ||
      q.includes('elimina') ||
      q.includes('delete') ||
      q.includes('update') ||
      q.includes('insert') ||
      q.includes('drop table') ||
      q.includes('cambiar')
    ) {
      return 'Como visitante del portafolio, tus permisos son de solo lectura. No es posible modificar, crear ni eliminar registros de la base de datos de Emmanuel.';
    }

    // Projects query
    if (q.includes('proyecto') || q.includes('project') || q.includes('portafolio') || q.includes('trabajos') || q.includes('apps')) {
      const projs = data.projects
        .map(
          (p) =>
            `• **${p.title}**: ${p.description}\n  *Tecnologías*: ${p.tags.join(', ')}`
        )
        .join('\n\n');
      return `Emmanuel ha desarrollado proyectos destacados con foco en alto rendimiento e inteligencia artificial:\n\n${projs}\n\n¿Deseas conocer más detalles técnicos sobre alguno de ellos?`;
    }

    // Skills & technologies query
    if (q.includes('habilidad') || q.includes('skill') || q.includes('tecnologia') || q.includes('stack') || q.includes('react') || q.includes('typescript') || q.includes('next') || q.includes('node') || q.includes('base de datos') || q.includes('ia') || q.includes('ai')) {
      const summary = Object.entries(data.skillsByCategory)
        .map(([cat, list]) => `• **${cat}**: ${list.map((s) => s.name).join(', ')}`)
        .join('\n');
      return `El stack tecnológico de Emmanuel se compone de herramientas modernas y probadas en producción:\n\n${summary}\n\nSu especialidad principal es el desarrollo Full Stack con TypeScript, Next.js, Supabase, PostgreSQL y soluciones de IA.`;
    }

    // Education query
    if (q.includes('estudio') || q.includes('educacion') || q.includes('universidad') || q.includes('carrera') || q.includes('titulo') || q.includes('formacion') || q.includes('certificacion')) {
      const edus = data.education
        .map((e) => `• **${e.degree}** en ${e.fieldOfStudy} - *${e.institution}* (${e.startDate} - ${e.endDate || 'Presente'})\n  ${e.description || ''}`)
        .join('\n\n');
      return `Formación académica de Emmanuel:\n\n${edus}`;
    }

    // Contact & hire query
    if (q.includes('contacto') || q.includes('correo') || q.includes('email') || q.includes('whatsapp') || q.includes('telefono') || q.includes('celular') || q.includes('contratar') || q.includes('disponible') || q.includes('hire') || q.includes('redes') || q.includes('github') || q.includes('linkedin')) {
      const p = data.profile;
      return `Puedes ponerte en contacto directo con Emmanuel:\n\n• **Email**: ${p?.email || 'emmanuelarchi30@gmail.com'}\n• **WhatsApp Directo**: [+57 323 342 0309](https://wa.me/573233420309)\n• **Ubicación**: ${p?.location || 'Medellín, Colombia (Disponible Remoto)'}\n• **Estado**: ${p?.availableForHire ? 'Actualmente disponible para nuevas oportunidades y proyectos' : 'No disponible en este momento'}\n• **GitHub**: [github.com/emmanuelarchi30-alt](${p?.githubUrl || 'https://github.com/emmanuelarchi30-alt'})\n• **LinkedIn**: [linkedin.com](${p?.linkedinUrl || 'https://linkedin.com'})\n\nTambién puedes utilizar el formulario de contacto al final de esta página.`;
    }

    // Experience / bio query
    if (q.includes('quien es') || q.includes('experiencia') || q.includes('sobre') || q.includes('biografia') || q.includes('perfil') || q.includes('cuentame')) {
      const p = data.profile;
      return `**${p?.name || 'Emmanuel'}** - ${p?.title || 'Full Stack Engineer'}\n\n${p?.bio || ''}\n\nCuenta con más de ${p?.yearsExperience || 3} años de experiencia profesional trabajando en el desarrollo de aplicaciones web escalables y sistemas integrados con IA.`;
    }

    // Default polite grounded response
    return `¡Hola! Soy Archie, el asistente de inteligencia artificial de Emmanuel. Estoy aquí para resolver tus dudas sobre su perfil profesional, proyectos desarrollados, habilidades técnicas y educación, basándome en información real de su base de datos en Supabase.\n\nPuedes preguntarme por ejemplo:\n- "¿Cuáles son sus proyectos más recientes?"\n- "¿Qué tecnologías domina en Frontend y Backend?"\n- "¿Cuál es su experiencia con Inteligencia Artificial y bases de datos?"\n- "¿Cómo puedo contactar a Emmanuel para una propuesta?"`;
  }
}
