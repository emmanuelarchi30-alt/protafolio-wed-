import EducationSection from '@/components/EducationSection';
import PortfolioShell from '@/components/PortfolioShell';
import { PortfolioService } from '@/services/portfolio.service';

export const revalidate = 60;

export default async function EducationPage() {
  const { profile, education } = await PortfolioService.getFullPortfolioData();

  return (
    <PortfolioShell profile={profile}>
      <EducationSection education={education} />
    </PortfolioShell>
  );
}
