import { useEffect, useRef } from 'react';
import type { MutableRefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import type { ScrollState } from '../types/scroll';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  scrollStateRef: MutableRefObject<ScrollState>;
  onExplore: () => void;
}

export function HeroSection({ scrollStateRef, onExplore }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleLeftRef = useRef<HTMLDivElement>(null);
  const titleRightRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => {
            scrollStateRef.current.heroProgress = self.progress;
          },
        },
      });

      if (titleLeftRef.current) {
        tl.to(
          titleLeftRef.current,
          {
            yPercent: -24,
            xPercent: -4,
            opacity: 0.25,
            ease: 'none',
            duration: 1,
          },
          0
        );
      }

      if (titleRightRef.current) {
        tl.to(
          titleRightRef.current,
          {
            yPercent: -14,
            xPercent: 4,
            opacity: 0.25,
            ease: 'none',
            duration: 1,
          },
          0
        );
      }

      if (metaRef.current) {
        tl.to(
          metaRef.current,
          {
            y: -36,
            opacity: 0,
            ease: 'none',
            duration: 0.55,
          },
          0
        );
      }
    }, section);

    return () => ctx.revert();
  }, [scrollStateRef]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[108vh] w-full flex flex-col justify-between pt-28 pb-12 px-6 sm:px-10 lg:px-14 overflow-hidden"
    >
      {/* Subtle warm radial vignette behind the 3D centerpiece */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 52% 62% at 50% 48%, rgba(154, 123, 79, 0.13) 0%, rgba(74, 18, 28, 0.04) 42%, transparent 74%)',
        }}
      />

      {/* Top editorial index strip */}
      <div className="mx-auto w-full max-w-[1440px] flex items-center justify-between border-t border-[#1B1716]/12 pt-4 text-[11px] uppercase tracking-[0.26em] text-[#5C524E]">
        <span>Edition XII · Wine Cellar</span>
        <span className="hidden sm:inline">Bordeaux · Bourgogne · Alsace · Piedmont</span>
        <span>12.5 °C · 72% Humidity</span>
      </div>

      {/* Main monumental editorial typography framing the 3D wine bottle */}
      <div className="relative mx-auto w-full max-w-[1440px] my-auto py-12 lg:py-0 grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
        <div ref={titleLeftRef} className="lg:col-span-5 z-20 space-y-6">
          <p className="text-xs uppercase tracking-[0.32em] text-[#4A121C] font-medium">
            Sommelier’s Curated Collection
          </p>
          <h1 className="font-editorial text-[clamp(3.6rem,7.2vw,6.8rem)] leading-[0.88] tracking-[-0.02em] text-[#1B1716] font-normal">
            The Wine
            <span className="block italic text-[#4A121C] pl-4 sm:pl-10">List</span>
          </h1>
          <p className="max-w-md text-sm sm:text-[15px] leading-relaxed text-[#5C524E]">
            A meticulously curated archive of Old World grand terroirs — from
            crystalline whites of Chablis and Alsace to cellared vintages of
            Pauillac, Côte de Nuits, and Barolo.
          </p>
        </div>

        {/* Central breathing space reserved for the 3D bottle on desktop */}
        <div className="hidden lg:block lg:col-span-3 h-[54vh]" aria-hidden="true" />

        <div
          ref={titleRightRef}
          className="lg:col-span-4 z-20 flex flex-col lg:items-end lg:text-right space-y-6"
        >
          <div className="border-l-2 lg:border-l-0 lg:border-r-2 border-[#4A121C]/40 pl-4 lg:pl-0 lg:pr-5 space-y-1.5">
            <span className="block text-[10px] uppercase tracking-[0.28em] text-[#5C524E]">
              Cuvée of the Evening
            </span>
            <p className="font-editorial text-2xl sm:text-3xl text-[#1B1716] italic">
              Château Pichon Baron
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-[#4A121C]">
              Pauillac Grand Cru Classé · 2016
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 pt-2 max-w-xs">
            <div>
              <span className="block font-editorial text-3xl sm:text-4xl text-[#1B1716]">
                180+
              </span>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#5C524E]">
                labels in the cellar
              </span>
            </div>
            <div>
              <span className="block font-editorial text-3xl sm:text-4xl text-[#1B1716]">
                1998
              </span>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#5C524E]">
                oldest vintage
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom scroll invitation */}
      <div
        ref={metaRef}
        className="mx-auto w-full max-w-[1440px] flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 border-b border-[#1B1716]/12 pb-4 z-20"
      >
        <p className="max-w-sm text-xs leading-relaxed text-[#5C524E]">
          Scroll to explore the geology of each terroir and uncover the
          sommelier’s tasting notes for every bottle.
        </p>

        <button
          type="button"
          onClick={onExplore}
          className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.26em] text-[#4A121C] font-medium hover:opacity-75 transition-opacity cursor-pointer"
        >
          <span>Explore the List</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#4A121C]/30 transition-transform duration-500 group-hover:translate-y-1">
            <ArrowDown className="h-3.5 w-3.5" />
          </span>
        </button>
      </div>
    </section>
  );
}
