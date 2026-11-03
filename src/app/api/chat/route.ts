import { NextRequest, NextResponse } from 'next/server';
import { chatMessageSchema } from '@/schemas/chat.schema';
import { AIService } from '@/services/ai.service';
import { RateLimitService } from '@/services/rate-limit.service';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // 1. Zod schema validation
    const parsed = chatMessageSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: 'Datos de solicitud inválidos',
          details: parsed.error.format(),
        },
        { status: 400 }
      );
    }

    const { message, visitorId, consentGiven, history } = parsed.data;

    // 2. Rate limiting check (e.g. 20 requests per minute per visitor)
    const rateLimit = RateLimitService.check(visitorId, 20, 60000);
    if (!rateLimit.success) {
      return NextResponse.json(
        {
          success: false,
          error: `Has alcanzado el límite de consultas por minuto. Por favor espera ${Math.ceil(
            rateLimit.resetInMs / 1000
          )} segundos.`,
        },
        { status: 429 }
      );
    }

    // 3. Process response through AI Service grounded in Supabase PostgreSQL
    const result = await AIService.askEmmanuelAI({
      message,
      visitorId,
      consentGiven,
      history,
    });

    return NextResponse.json({
      success: true,
      answer: result.answer,
      conversationId: result.conversationId,
      consentGiven,
      remainingRequests: rateLimit.remaining,
    });
  } catch (error) {
    console.error('API Error in /api/chat:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Ocurrió un error al procesar tu solicitud con Emmanuel AI.',
      },
      { status: 500 }
    );
  }
}
