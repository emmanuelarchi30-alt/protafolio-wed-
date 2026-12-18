import ContactSection from '@/components/ContactSection';
import PortfolioShell from '@/components/PortfolioShell';
import { PortfolioService } from '@/services/portfolio.service';

export const revalidate = 60;

export default async function ContactPage() {
  const { profile } = await PortfolioService.getFullPortfolioData();

  return (
    <PortfolioShell profile={profile}>
      <ContactSection profile={profile} />
    </PortfolioShell>
  );
}
