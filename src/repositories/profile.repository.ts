import { prisma } from '@/lib/prisma';
import type { Profile } from '@prisma/client';

export class ProfileRepository {
  static async getProfile(): Promise<Profile | null> {
    return prisma.profile.findFirst({
      orderBy: { createdAt: 'desc' },
    });
  }
}
