import { prisma } from '@/lib/prisma';
import type { Project } from '@prisma/client';

export class ProjectRepository {
  static async getAllProjects(): Promise<Project[]> {
    return prisma.project.findMany({
      orderBy: [
        { order: 'asc' },
        { createdAt: 'desc' },
      ],
    });
  }

  static async getFeaturedProjects(): Promise<Project[]> {
    return prisma.project.findMany({
      where: { featured: true },
      orderBy: { order: 'asc' },
    });
  }

  static async getProjectBySlug(slug: string): Promise<Project | null> {
    return prisma.project.findUnique({
      where: { slug },
    });
  }
}
