import { Wine } from 'lucide-react';

interface NavbarProps {
  onNavigate: (target: string | number) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 pointer-events-none">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-5 flex items-center justify-between">
        <button
          type="button"
          onClick={() => onNavigate(0)}
          className="pointer-events-auto group flex items-center gap-3 text-left focus:outline-none"
          aria-label="Back to top — Maison de Terroir"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#4A121C]/25 bg-[#F6F1E7]/85 backdrop-blur-sm text-[#4A121C] transition-colors duration-300 group-hover:bg-[#4A121C] group-hover:text-[#F6F1E7]">
            <Wine className="h-4 w-4" strokeWidth={1.6} />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-editorial text-lg sm:text-xl font-semibold tracking-[0.06em] text-[#1B1716]">
              Maison de Terroir
            </span>
            <span className="text-[10px] uppercase tracking-[0.26em] text-[#5C524E] mt-0.5">
              Wine List · Cellar No. 4
            </span>
          </span>
        </button>

        <nav
          aria-label="Wine list navigation"
          className="pointer-events-auto hidden md:flex items-center gap-8 rounded-full border border-[#1B1716]/10 bg-[#F6F1E7]/82 px-7 py-2.5 backdrop-blur-sm shadow-[0_8px_30px_rgba(27,23,22,0.05)]"
        >
          <button
            type="button"
            onClick={() => onNavigate('#terroir')}
            className="text-xs uppercase tracking-[0.22em] text-[#1B1716]/80 hover:text-[#4A121C] transition-colors cursor-pointer"
          >
            Terroir
          </button>
          <span className="h-1 w-1 rounded-full bg-[#4A121C]/30" />
          <button
            type="button"
            onClick={() => onNavigate('#catalog')}
            className="text-xs uppercase tracking-[0.22em] text-[#1B1716]/80 hover:text-[#4A121C] transition-colors cursor-pointer"
          >
            Collection
          </button>
          <span className="h-1 w-1 rounded-full bg-[#4A121C]/30" />
          <button
            type="button"
            onClick={() => onNavigate('#reserve')}
            className="text-xs uppercase tracking-[0.22em] text-[#4A121C] font-medium hover:opacity-75 transition-opacity cursor-pointer"
          >
            Reserve a Table
          </button>
        </nav>

        <div className="pointer-events-auto hidden sm:flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#5C524E]">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#4A121C]" />
          <span>2026 Season</span>
        </div>
      </div>
    </header>
  );
}
