import React from 'react';
import HeroSection from '@/components/home/HeroSection';
import FeaturesSection from '@/components/home/FeaturesSection';
import PlatformsSection from '@/components/home/PlatformsSection';
import DomainSelector from '@/components/home/DomainSelector';
import CTASection from '@/components/home/CTASection';

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <FeaturesSection />
      <PlatformsSection />
      <DomainSelector />
      <CTASection />
    </div>
  );
}
