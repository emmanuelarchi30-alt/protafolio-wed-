import PortfolioShell from '@/components/PortfolioShell';
import SkillsSection from '@/components/SkillsSection';
import { PortfolioService } from '@/services/portfolio.service';

export const revalidate = 60;

export default async function SkillsPage() {
  const { profile, skillsByCategory } = await PortfolioService.getFullPortfolioData();

  return (
    <PortfolioShell profile={profile}>
      <SkillsSection skillsByCategory={skillsByCategory} />
    </PortfolioShell>
  );
}
