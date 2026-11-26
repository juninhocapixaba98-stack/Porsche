import { useCallback, useState } from 'react';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InteriorExplorer } from './components/InteriorExplorer';
import { MultiAngleShowroom } from './components/MultiAngleShowroom';
import { Navbar } from './components/Navbar';
import { PhotoGallery } from './components/PhotoGallery';
import { InquiryIntent, SalesConversion } from './components/SalesConversion';
import { ScrollytellingEngineering } from './components/ScrollytellingEngineering';
import { TechnicalSpecs } from './components/TechnicalSpecs';

export default function App() {
  const [selectedIntent, setSelectedIntent] = useState<InquiryIntent>('proposta');

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleRequestProposal = useCallback(() => {
    setSelectedIntent('proposta');
    scrollToSection('contato');
  }, [scrollToSection]);

  return (
    <div className="min-h-screen bg-[#090A0C] text-[#F4F5F7] flex flex-col">
      <Navbar onRequestProposal={handleRequestProposal} />

      <main className="flex-1">
        <HeroSection
          onExplore={() => scrollToSection('showroom')}
          onRequestProposal={handleRequestProposal}
        />

        <MultiAngleShowroom />

        <InteriorExplorer />

        <ScrollytellingEngineering />

        <TechnicalSpecs />

        <PhotoGallery />

        <SalesConversion
          selectedIntent={selectedIntent}
          onChangeIntent={setSelectedIntent}
        />
      </main>

      <Footer />
    </div>
  );
}
