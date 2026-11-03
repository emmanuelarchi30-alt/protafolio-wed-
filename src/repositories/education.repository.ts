import { prisma } from '@/lib/prisma';
import type { Education } from '@prisma/client';

export class EducationRepository {
  static async getAllEducation(): Promise<Education[]> {
    return prisma.education.findMany({
      orderBy: [
        { order: 'asc' },
        { startDate: 'desc' },
      ],
    });
  }
}
