import { useEffect, useRef } from 'react';
import type { MutableRefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Thermometer } from 'lucide-react';
import { CATEGORY_THEMES, WINES } from '../data/wines';
import type { WineItem } from '../data/wines';
import type { ScrollState, WineCategory } from '../types/scroll';

gsap.registerPlugin(ScrollTrigger);

interface CatalogSectionProps {
  scrollStateRef: MutableRefObject<ScrollState>;
  onSelectWine: (wine: WineItem) => void;
}

const CATEGORY_ORDER: WineCategory[] = ['white', 'rose', 'red'];

export function CatalogSection({ scrollStateRef, onSelectWine }: CatalogSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const badgeRefs = useRef<Record<WineCategory, HTMLSpanElement | null>>({
    white: null,
    rose: null,
    red: null,
  });

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const getScrollDistance = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 80);

      const updateActiveBadges = (cat: WineCategory) => {
        CATEGORY_ORDER.forEach((key) => {
          const el = badgeRefs.current[key];
          if (el) {
            el.dataset.active = key === cat ? 'true' : 'false';
          }
        });
      };

      updateActiveBadges('white');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getScrollDistance()}`,
          pin: true,
          scrub: 0.75,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            scrollStateRef.current.catalogProgress = self.progress;
            const cat: WineCategory =
              self.progress < 0.34
                ? 'white'
                : self.progress < 0.67
                  ? 'rose'
                  : 'red';
            if (scrollStateRef.current.activeCategory !== cat) {
              scrollStateRef.current.activeCategory = cat;
              updateActiveBadges(cat);
            }
            if (progressFillRef.current) {
              progressFillRef.current.style.transform = `scaleX(${Math.max(0.04, self.progress)})`;
            }
          },
          onLeaveBack: () => {
            scrollStateRef.current.catalogProgress = 0;
            scrollStateRef.current.activeCategory = 'red';
          },
          onLeave: () => {
            scrollStateRef.current.catalogProgress = 1;
            scrollStateRef.current.activeCategory = 'red';
          },
        },
      });

      // Horizontal translation of the wine gallery track
      tl.to(
        track,
        {
          x: () => -getScrollDistance(),
          ease: 'none',
          duration: 1,
        },
        0
      );

      // Smooth editorial background tint transitions: White -> Rosé -> Red
      tl.to(
        section,
        {
          backgroundColor: CATEGORY_THEMES.white.bg,
          duration: 0.01,
          ease: 'none',
        },
        0
      )
        .to(
          section,
          {
            backgroundColor: CATEGORY_THEMES.rose.bg,
            duration: 0.35,
            ease: 'none',
          },
          0.28
        )
        .to(
          section,
          {
            backgroundColor: CATEGORY_THEMES.red.bg,
            duration: 0.35,
            ease: 'none',
          },
          0.63
        );
    }, section);

    return () => ctx.revert();
  }, [scrollStateRef]);

  return (
    <section
      ref={sectionRef}
      id="catalog"
      className="relative min-h-screen w-full flex flex-col justify-between py-24 overflow-hidden"
      style={{ backgroundColor: CATEGORY_THEMES.white.bg }}
    >
      {/* Top horizontal catalog header & category transition indicator */}
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14 z-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <p className="text-[11px] uppercase tracking-[0.32em] text-[#4A121C] font-medium">
            Глава II · Винный атлас
          </p>
          <h2 className="font-editorial text-4xl sm:text-5xl text-[#1B1716] leading-none font-normal">
            Коллекция <span className="italic text-[#4A121C]">погреба</span>
          </h2>
        </div>

        {/* Category progression pills (White -> Rosé -> Red) */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {CATEGORY_ORDER.map((cat, idx) => (
            <span
              key={cat}
              ref={(el) => {
                badgeRefs.current[cat] = el;
              }}
              data-active={idx === 0 ? 'true' : 'false'}
              className="inline-flex items-center gap-2 rounded-full border border-[#1B1716]/15 px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[#5C524E] transition-all duration-300 data-[active=true]:border-[#4A121C] data-[active=true]:bg-[#4A121C] data-[active=true]:text-[#F6F1E7]"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{
                  backgroundColor:
                    cat === 'white'
                      ? '#D6B872'
                      : cat === 'rose'
                        ? '#D88D89'
                        : '#7B2031',
                }}
              />
              {CATEGORY_THEMES[cat].label}
            </span>
          ))}
        </div>
      </div>

      {/* Horizontally scrolling card gallery */}
      <div className="relative z-20 my-auto py-8">
        <div
          ref={trackRef}
          className="flex items-stretch gap-6 sm:gap-8 pl-6 sm:pl-10 lg:pl-14 pr-20 will-change-transform"
        >
          {WINES.map((wine, idx) => {
            const isCategoryStart =
              idx === 0 || WINES[idx - 1].category !== wine.category;
            const theme = CATEGORY_THEMES[wine.category];

            return (
              <div key={wine.id} className="flex items-stretch gap-6 sm:gap-8 shrink-0">
                {isCategoryStart && (
                  <div className="w-[240px] sm:w-[270px] shrink-0 flex flex-col justify-between rounded-2xl border border-[#1B1716]/12 bg-[#1B1716]/[0.03] p-6 sm:p-7 backdrop-blur-sm">
                    <div className="space-y-3">
                      <span
                        className="inline-block rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.26em] font-medium"
                        style={{
                          backgroundColor: theme.badgeBg,
                          color: theme.accent,
                        }}
                      >
                        Раздел 0{CATEGORY_ORDER.indexOf(wine.category) + 1}
                      </span>
                      <h3 className="font-editorial text-4xl text-[#1B1716] leading-tight">
                        {theme.label}
                      </h3>
                    </div>

                    <div className="space-y-4">
                      <p className="text-sm leading-relaxed text-[#5C524E]">
                        {theme.subtitle}
                      </p>
                      <div className="h-px w-12 bg-[#4A121C]/40" />
                      <p className="text-[10px] uppercase tracking-[0.24em] text-[#5C524E]">
                        Нажмите на карту для дегустации
                      </p>
                    </div>
                  </div>
                )}

                <article
                  onClick={() => onSelectWine(wine)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectWine(wine);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Открыть дегустационные заметки: ${wine.name}`}
                  className="group relative w-[84vw] sm:w-[400px] lg:w-[430px] shrink-0 flex flex-col justify-between rounded-2xl border border-[#1B1716]/12 bg-[#FBF8F2]/92 backdrop-blur-md p-7 sm:p-8 shadow-[0_18px_48px_rgba(27,23,22,0.06)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#4A121C]/35 hover:shadow-[0_28px_64px_rgba(74,18,28,0.12)] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#4A121C]/50"
                >
                  {/* Top metadata line */}
                  <div className="space-y-5">
                    <div className="flex items-center justify-between border-b border-[#1B1716]/10 pb-4">
                      <div className="flex items-center gap-3">
                        <span className="font-editorial italic text-2xl text-[#4A121C]">
                          № {wine.number}
                        </span>
                        <span className="h-3.5 w-px bg-[#1B1716]/15" />
                        <span className="text-xs uppercase tracking-[0.2em] text-[#5C524E]">
                          {wine.vintage}
                        </span>
                      </div>
                      <span
                        className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-medium"
                        style={{
                          backgroundColor: `${wine.accentHex}1A`,
                          color: wine.accentHex,
                        }}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: wine.accentHex }}
                        />
                        {wine.categoryLabel}
                      </span>
                    </div>

                    {/* Title & appellation */}
                    <div className="space-y-1.5">
                      <p className="text-[11px] uppercase tracking-[0.22em] text-[#5C524E]">
                        {wine.producer} · {wine.region}
                      </p>
                      <h3 className="font-editorial text-3xl sm:text-[2.1rem] leading-[1.06] text-[#1B1716] group-hover:text-[#4A121C] transition-colors">
                        {wine.name}
                      </h3>
                      <p className="text-xs text-[#9A7B4F]">{wine.grape}</p>
                    </div>

                    {/* Short sommelier impression */}
                    <p className="text-sm leading-relaxed text-[#5C524E]">
                      {wine.shortNote}
                    </p>

                    {/* Aroma tags preview */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {wine.aromas.slice(0, 3).map((aroma) => (
                        <span
                          key={aroma}
                          className="rounded-full border border-[#1B1716]/10 bg-[#F6F1E7] px-3 py-1 text-[11px] text-[#5C524E]"
                        >
                          {aroma}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom pricing & tasting notes trigger */}
                  <div className="mt-7 pt-5 border-t border-[#1B1716]/10 flex items-end justify-between gap-4">
                    <div className="space-y-1">
                      <span className="flex items-center gap-1 text-[11px] text-[#5C524E]">
                        <Thermometer className="h-3.5 w-3.5 text-[#4A121C]" />
                        Подача {wine.servingTemp}
                      </span>
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-editorial text-2xl font-semibold text-[#1B1716]">
                          {wine.priceBottle}
                        </span>
                        <span className="text-xs text-[#5C524E]">
                          / {wine.priceGlass} бокал
                        </span>
                      </div>
                    </div>

                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#4A121C]/25 text-[#4A121C] transition-all duration-300 group-hover:bg-[#4A121C] group-hover:text-[#F6F1E7] group-hover:border-[#4A121C]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom horizontal scroll progress bar */}
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14 z-20 flex items-center justify-between gap-6">
        <div className="flex-1 h-px bg-[#1B1716]/15 overflow-hidden">
          <div
            ref={progressFillRef}
            className="h-full w-full bg-[#4A121C] origin-left"
            style={{ transform: 'scaleX(0.04)' }}
          />
        </div>
        <span className="text-[11px] uppercase tracking-[0.24em] text-[#5C524E] shrink-0">
          {WINES.length} избранных кюве · Белое → Розовое → Красное
        </span>
      </div>
    </section>
  );
}
