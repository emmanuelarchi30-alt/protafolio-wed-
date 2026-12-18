import EmmanuelAIChat from '@/components/EmmanuelAIChat';
import PortfolioShell from '@/components/PortfolioShell';
import { PortfolioService } from '@/services/portfolio.service';

export const revalidate = 60;

export default async function ArchieAIPage() {
  const { profile } = await PortfolioService.getFullPortfolioData();

  return (
    <PortfolioShell profile={profile}>
      <EmmanuelAIChat />
    </PortfolioShell>
  );
}
