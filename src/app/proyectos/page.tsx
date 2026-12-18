import ProjectsSection from '@/components/ProjectsSection';
import PortfolioShell from '@/components/PortfolioShell';
import { PortfolioService } from '@/services/portfolio.service';

export const revalidate = 60;

export default async function ProjectsPage() {
  const { profile, projects } = await PortfolioService.getFullPortfolioData();

  return (
    <PortfolioShell profile={profile}>
      <ProjectsSection projects={projects} />
    </PortfolioShell>
  );
}
