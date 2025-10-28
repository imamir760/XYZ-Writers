import { CombinedFeaturesServicesSection } from '@/components/combined-features-services-section';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { HeroSection } from '@/components/hero-section';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <CombinedFeaturesServicesSection />
      </main>
      <Footer />
    </div>
  );
}
