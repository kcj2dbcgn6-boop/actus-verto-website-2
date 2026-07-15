import Hero from '@/components/Hero';
import FeaturedInsights from '@/components/FeaturedInsights';
import Statement from '@/components/Statement';
// import ClientStories from '@/components/ClientStories';
import ServicesSection from '@/components/ServicesSection';
import SectorsSection from '@/components/SectorsSection';
import AboutSplit from '@/components/AboutSplit';
import TeamSection from '@/components/TeamSection';
import StatsBand from '@/components/StatsBand';
import IntappStrip from '@/components/IntappStrip';
import ClientsSection from '@/components/ClientsSection';
import CTASection from '@/components/CTASection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedInsights />
      <Statement />
      {/* <ClientStories /> */}
      <ServicesSection />
      <SectorsSection />
      <AboutSplit />
      <TeamSection />
      <StatsBand />
      <IntappStrip />
      <ClientsSection />
      <CTASection />
    </>
  );
}
