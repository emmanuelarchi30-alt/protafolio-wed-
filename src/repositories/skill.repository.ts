import { prisma } from '@/lib/prisma';
import type { Skill } from '@prisma/client';

export class SkillRepository {
  static async getAllSkills(): Promise<Skill[]> {
    return prisma.skill.findMany({
      orderBy: [
        { order: 'asc' },
        { level: 'desc' },
      ],
    });
  }

  static async getSkillsByCategory(): Promise<Record<string, Skill[]>> {
    const skills = await this.getAllSkills();
    return skills.reduce((acc, skill) => {
      if (!acc[skill.category]) {
        acc[skill.category] = [];
      }
      acc[skill.category].push(skill);
      return acc;
    }, {} as Record<string, Skill[]>);
  }
}
