import React from 'react';
import HeroSection from '@/components/HeroSection';
import PortfolioShell from '@/components/PortfolioShell';
import { PortfolioService } from '@/services/portfolio.service';

export const revalidate = 60; // ISR cache revalidation every minute

export default async function Home() {
  const { profile } = await PortfolioService.getFullPortfolioData();

  return (
    <PortfolioShell profile={profile}>
      <HeroSection profile={profile} />
    </PortfolioShell>
  );
}
