import { useEffect, useRef } from 'react';
import type { MutableRefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass, Mountain, Sparkles } from 'lucide-react';
import { TERROIR_CHAPTERS } from '../data/wines';
import type { ScrollState } from '../types/scroll';

gsap.registerPlugin(ScrollTrigger);

interface TerroirSectionProps {
  scrollStateRef: MutableRefObject<ScrollState>;
}

export function TerroirSection({ scrollStateRef }: TerroirSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const navRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];
      const navItems = navRefs.current.filter(Boolean) as HTMLDivElement[];

      // Initial state: first chapter visible, subsequent chapters staged below
      cards.forEach((card, i) => {
        gsap.set(card, {
          autoAlpha: i === 0 ? 1 : 0,
          y: i === 0 ? 0 : 48,
          scale: i === 0 ? 1 : 0.96,
        });
      });

      const updateNavIndicators = (activeIdx: number) => {
        navItems.forEach((item, i) => {
          const isActive = i === activeIdx;
          item.dataset.active = isActive ? 'true' : 'false';
        });
      };
      updateNavIndicators(0);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${window.innerHeight * 2.8}`,
          pin: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            scrollStateRef.current.terroirProgress = self.progress;
            const idx = Math.min(
              TERROIR_CHAPTERS.length - 1,
              Math.floor(self.progress * TERROIR_CHAPTERS.length)
            );
            if (scrollStateRef.current.activeChapter !== idx) {
              scrollStateRef.current.activeChapter = idx;
              scrollStateRef.current.activeBottle = TERROIR_CHAPTERS[idx].bottleStyle;
              updateNavIndicators(idx);
            }
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleY(${Math.max(0.06, self.progress)})`;
            }
          },
          onLeaveBack: () => {
            scrollStateRef.current.terroirProgress = 0;
            scrollStateRef.current.activeChapter = 0;
            updateNavIndicators(0);
          },
          onLeave: () => {
            scrollStateRef.current.terroirProgress = 1;
          },
        },
      });

      // Transition smoothly across chapters 0 -> 1 -> 2 -> 3
      for (let i = 0; i < cards.length - 1; i++) {
        tl.to(
          cards[i],
          {
            autoAlpha: 0,
            y: -44,
            scale: 0.97,
            duration: 0.45,
            ease: 'power2.inOut',
          },
          i + 0.55
        ).to(
          cards[i + 1],
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.5,
            ease: 'power2.out',
          },
          i + 0.65
        );
      }

      // Hold the final chapter briefly before unpinning
      tl.to({}, { duration: 0.45 });
    }, section);

    return () => ctx.revert();
  }, [scrollStateRef]);

  return (
    <section
      ref={sectionRef}
      id="terroir"
      className="relative min-h-screen w-full flex items-center px-6 sm:px-10 lg:px-14 py-24 overflow-hidden bg-[#F6F1E7]/70"
    >
      {/* Subtle architectural hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#1B1716]/12"
      />

      <div className="mx-auto w-full max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
        {/* Left sticky narrative & chapter ledger */}
        <div className="lg:col-span-4 z-20 space-y-8">
          <div className="space-y-4">
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#4A121C] font-medium">
              Chapter I · Terroir & Provenance
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl xl:text-[3.6rem] leading-[0.95] text-[#1B1716] font-normal">
              The Voice of Soil,
              <span className="block italic text-[#4A121C]">carved in stone</span>
            </h2>
            <p className="text-sm leading-relaxed text-[#5C524E] max-w-sm">
              We partner with historic estates where minimal cellar intervention
              allows the pure signature of each vineyard to speak with quiet clarity.
            </p>
          </div>

          {/* Vertical progress rail + chapter markers */}
          <div className="relative pl-6 space-y-4">
            <div className="absolute left-0 top-1 bottom-1 w-px bg-[#1B1716]/15 overflow-hidden">
              <div
                ref={progressBarRef}
                className="w-full h-full bg-[#4A121C] origin-top"
                style={{ transform: 'scaleY(0.06)' }}
              />
            </div>

            {TERROIR_CHAPTERS.map((chapter, idx) => (
              <div
                key={chapter.index}
                ref={(el) => {
                  navRefs.current[idx] = el;
                }}
                data-active={idx === 0 ? 'true' : 'false'}
                className="group transition-all duration-300 opacity-45 data-[active=true]:opacity-100 data-[active=true]:translate-x-1"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-editorial italic text-base text-[#4A121C] w-6">
                    {chapter.index}.
                  </span>
                  <span className="font-editorial text-xl text-[#1B1716]">
                    {chapter.region}
                  </span>
                </div>
                <p className="pl-9 text-[11px] uppercase tracking-[0.18em] text-[#5C524E]">
                  {chapter.coordinates}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Center 3D bottle stage breathing column */}
        <div className="hidden lg:block lg:col-span-3 h-[62vh]" aria-hidden="true" />

        {/* Right transitioning regional chapter cards */}
        <div className="lg:col-span-5 z-20 relative min-h-[430px] sm:min-h-[460px] flex items-center">
          {TERROIR_CHAPTERS.map((chapter, idx) => (
            <div
              key={chapter.index}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="absolute inset-x-0 rounded-2xl border border-[#1B1716]/12 bg-[#F6F1E7]/94 backdrop-blur-sm p-7 sm:p-9 shadow-[0_24px_60px_rgba(27,23,22,0.08)] will-change-transform"
            >
              <div className="flex items-center justify-between border-b border-[#1B1716]/10 pb-4 mb-6">
                <span className="font-editorial italic text-3xl text-[#4A121C]">
                  {chapter.index} / IV
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#5C524E]">
                  <Compass className="h-3.5 w-3.5 text-[#9A7B4F]" />
                  {chapter.coordinates}
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="font-editorial text-3xl sm:text-4xl text-[#1B1716] leading-tight">
                    {chapter.region}
                  </h3>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#9A7B4F] mt-1">
                    {chapter.subtitle}
                  </p>
                </div>

                <blockquote className="font-editorial italic text-xl sm:text-2xl text-[#4A121C] leading-snug border-l-2 border-[#4A121C]/35 pl-4 py-0.5">
                  “{chapter.quote}”
                </blockquote>

                <p className="text-sm leading-relaxed text-[#5C524E]">
                  {chapter.description}
                </p>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#1B1716]/10 text-xs">
                  <div className="space-y-1">
                    <dt className="uppercase tracking-[0.2em] text-[#5C524E] flex items-center gap-1.5">
                      <Mountain className="h-3.5 w-3.5 text-[#4A121C]" />
                      Soil & Elevation
                    </dt>
                    <dd className="text-[#1B1716] leading-snug">
                      {chapter.soil} · {chapter.elevation}
                    </dd>
                  </div>
                  <div className="space-y-1">
                    <dt className="uppercase tracking-[0.2em] text-[#5C524E] flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-[#4A121C]" />
                      Signature Grapes
                    </dt>
                    <dd className="text-[#1B1716] leading-snug">
                      {chapter.signatureGrape}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
