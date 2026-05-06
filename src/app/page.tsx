'use client';

import { HomeHeader } from '@/components/home/home-header';
import { HeroSection } from '@/components/home/hero-section';
import { ToolsGrid } from '@/components/home/tools-grid';
import { AirdropsSection } from '@/components/home/airdrops-section';
import { TestnetsSection } from '@/components/home/testnets-section';
import { Footer } from '@/components/home/footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col dot-grid">
      <HomeHeader />
      <main className="flex-1">
        <HeroSection />
        <ToolsGrid />
        <AirdropsSection />
        <TestnetsSection />
      </main>
      <Footer />
    </div>
  );
}
