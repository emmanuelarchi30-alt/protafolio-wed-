import { prisma } from '@/lib/prisma';
import type { Contact } from '@prisma/client';

export interface CreateContactDTO {
  name: string;
  email: string;
  subject?: string;
  message: string;
  consent: boolean;
}

export class ContactRepository {
  static async createContactMessage(data: CreateContactDTO): Promise<Contact> {
    return prisma.contact.create({
      data: {
        name: data.name.trim(),
        email: data.email.trim().toLowerCase(),
        subject: data.subject?.trim() || 'Contacto desde Portafolio',
        message: data.message.trim(),
        consent: data.consent,
      },
    });
  }
}
