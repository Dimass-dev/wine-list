import { useCallback, useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TerroirSection } from './components/TerroirSection';
import { CatalogSection } from './components/CatalogSection';
import { Scene3D } from './components/Scene3D';
import { TastingDrawer } from './components/TastingDrawer';
import { FooterSection } from './components/FooterSection';
import { useLenisGsap } from './hooks/useLenisGsap';
import { createInitialScrollState } from './types/scroll';
import type { WineItem } from './data/wines';

export default function App() {
  const scrollStateRef = useRef(createInitialScrollState());
  const { scrollTo, pauseScroll } = useLenisGsap(scrollStateRef);
  const [selectedWine, setSelectedWine] = useState<WineItem | null>(null);

  useEffect(() => {
    pauseScroll(Boolean(selectedWine));
  }, [selectedWine, pauseScroll]);

  const handleReserveBottle = useCallback(() => {
    setSelectedWine(null);
    window.setTimeout(() => {
      scrollTo('#reserve');
    }, 260);
  }, [scrollTo]);

  return (
    <div className="relative min-h-screen bg-[#F6F1E7] text-[#1B1716]">
      <Scene3D scrollStateRef={scrollStateRef} />
      <Navbar onNavigate={scrollTo} />
      <main className="relative z-20">
        <HeroSection
          scrollStateRef={scrollStateRef}
          onExplore={() => scrollTo('#terroir')}
        />
        <TerroirSection scrollStateRef={scrollStateRef} />
        <CatalogSection
          scrollStateRef={scrollStateRef}
          onSelectWine={setSelectedWine}
        />
      </main>
      <FooterSection
        scrollStateRef={scrollStateRef}
        onScrollTop={() => scrollTo(0)}
      />
      <TastingDrawer
        wine={selectedWine}
        onClose={() => setSelectedWine(null)}
        onReserveBottle={handleReserveBottle}
      />
    </div>
  );
}
