import { prisma } from '@/lib/prisma';
import type { Conversation, Message } from '@prisma/client';

export class ConversationRepository {
  static async getConversationWithMessages(conversationId: string): Promise<(Conversation & { messages: Message[] }) | null> {
    return prisma.conversation.findUnique({
      where: { id: conversationId },
      include: {
        messages: {
          orderBy: { createdAt: 'asc' },
        },
      },
    });
  }

  static async findOrCreateConversation(
    visitorId: string,
    consentGiven: boolean,
    title?: string
  ): Promise<Conversation | null> {
    // Only persist if visitor has explicitly given consent
    if (!consentGiven) {
      return null;
    }

    const existing = await prisma.conversation.findFirst({
      where: { visitorId },
      orderBy: { updatedAt: 'desc' },
    });

    if (existing) {
      return existing;
    }

    return prisma.conversation.create({
      data: {
        visitorId,
        consentGiven: true,
        title: title || 'Consulta Emmanuel AI',
      },
    });
  }

  static async addMessage(
    conversationId: string,
    role: 'user' | 'assistant' | 'system',
    content: string,
    consentGiven: boolean
  ): Promise<Message | null> {
    if (!consentGiven) {
      return null;
    }

    const message = await prisma.message.create({
      data: {
        conversationId,
        role,
        content,
      },
    });

    await prisma.conversation.update({
      where: { id: conversationId },
      data: { updatedAt: new Date() },
    });

    return message;
  }
}
