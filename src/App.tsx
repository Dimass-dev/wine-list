import { useRef } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { Scene3D } from './components/Scene3D';
import { FooterSection } from './components/FooterSection';
import { useLenisGsap } from './hooks/useLenisGsap';
import { createInitialScrollState } from './types/scroll';

export default function App() {
  const scrollStateRef = useRef(createInitialScrollState());
  const { scrollTo } = useLenisGsap(scrollStateRef);

  return (
    <div className="relative min-h-screen bg-[#F6F1E7] text-[#1B1716]">
      <Scene3D scrollStateRef={scrollStateRef} />
      <Navbar onNavigate={scrollTo} />
      <main className="relative z-20">
        <HeroSection
          scrollStateRef={scrollStateRef}
          onExplore={() => scrollTo('#terroir')}
        />
      </main>
      <FooterSection
        scrollStateRef={scrollStateRef}
        onScrollTop={() => scrollTo(0)}
      />
    </div>
  );
}
