import { NextRequest, NextResponse } from 'next/server';
import { contactSchema } from '@/schemas/contact.schema';
import { ContactRepository } from '@/repositories/contact.repository';
import { RateLimitService } from '@/services/rate-limit.service';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // 1. Zod validation
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: 'Formulario inválido',
          details: parsed.error.format(),
        },
        { status: 400 }
      );
    }

    // 2. Rate limiting (max 5 contact messages per 5 minutes per IP/identifier)
    const ip = req.headers.get('x-forwarded-for') || 'anonymous-visitor';
    const rateLimit = RateLimitService.check(`contact-${ip}`, 5, 300000);
    if (!rateLimit.success) {
      return NextResponse.json(
        {
          success: false,
          error: 'Has enviado demasiados mensajes recientemente. Por favor intenta más tarde.',
        },
        { status: 429 }
      );
    }

    // 3. Persist contact message in Supabase
    const savedContact = await ContactRepository.createContactMessage(parsed.data);

    return NextResponse.json({
      success: true,
      message: 'Mensaje recibido exitosamente. ¡Gracias por contactarme!',
      contactId: savedContact.id,
    });
  } catch (error) {
    console.error('Error in /api/contact:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Ocurrió un error al procesar el mensaje de contacto.',
      },
      { status: 500 }
    );
  }
}
