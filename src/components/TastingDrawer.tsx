import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Clock,
  Droplets,
  Sparkles,
  Thermometer,
  UtensilsCrossed,
  Wine,
  X,
} from 'lucide-react';
import type { WineItem } from '../data/wines';

interface TastingDrawerProps {
  wine: WineItem | null;
  onClose: () => void;
  onReserveBottle: () => void;
}

const STRUCTURE_LABELS: {
  key: keyof WineItem['structure'];
  label: string;
}[] = [
  { key: 'body', label: 'Тело и плотность' },
  { key: 'acidity', label: 'Кислотность' },
  { key: 'tannins', label: 'Танинная структура' },
  { key: 'minerality', label: 'Минеральность' },
];

export function TastingDrawer({
  wine,
  onClose,
  onReserveBottle,
}: TastingDrawerProps) {
  useEffect(() => {
    if (!wine) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [wine, onClose]);

  return (
    <AnimatePresence>
      {wine && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="tasting-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            key="tasting-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1B1716]/55 backdrop-blur-sm"
          />

          {/* Editorial Drawer Panel */}
          <motion.aside
            key={wine.id}
            data-lenis-prevent
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 h-full w-full max-w-xl bg-[#F6F1E7] text-[#1B1716] shadow-[-24px_0_80px_rgba(27,23,22,0.28)] flex flex-col border-l border-[#1B1716]/12"
          >
            {/* Top sticky header */}
            <div className="flex items-center justify-between px-7 sm:px-9 py-5 border-b border-[#1B1716]/12 bg-[#F6F1E7]/95 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <span className="font-editorial italic text-xl text-[#4A121C]">
                  Кюве № {wine.number}
                </span>
                <span className="h-3.5 w-px bg-[#1B1716]/15" />
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-[10px] uppercase tracking-[0.22em] font-medium"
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

              <button
                type="button"
                onClick={onClose}
                aria-label="Закрыть дегустационную карту"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1B1716]/15 text-[#1B1716] hover:bg-[#4A121C] hover:border-[#4A121C] hover:text-[#F6F1E7] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable sommelier notes body */}
            <div className="flex-1 overflow-y-auto px-7 sm:px-9 py-8 space-y-8">
              {/* Wine identity */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.4 }}
                className="space-y-3"
              >
                <p className="text-[11px] uppercase tracking-[0.26em] text-[#5C524E]">
                  {wine.producer} · {wine.country}, {wine.region}
                </p>
                <h2
                  id="tasting-drawer-title"
                  className="font-editorial text-4xl sm:text-[2.75rem] leading-[1.02] text-[#1B1716] font-normal"
                >
                  {wine.name}
                </h2>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#9A7B4F] pt-1">
                  <span className="font-medium text-[#4A121C]">
                    Винтаж {wine.vintage}
                  </span>
                  <span>·</span>
                  <span>{wine.appellation}</span>
                  <span>·</span>
                  <span>{wine.grape}</span>
                </div>
              </motion.div>

              {/* Sommelier note */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.16, duration: 0.4 }}
                className="rounded-xl border border-[#4A121C]/15 bg-[#EFE7D8]/75 p-6 space-y-2.5"
              >
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-[#4A121C] font-medium">
                  <Wine className="h-3.5 w-3.5" />
                  Дегустационная заметка сомелье
                </div>
                <p className="font-editorial italic text-xl text-[#1B1716] leading-snug">
                  «{wine.shortNote}»
                </p>
                <p className="text-sm leading-relaxed text-[#5C524E]">
                  {wine.sommelierNote}
                </p>
              </motion.div>

              {/* Serving specs grid */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22, duration: 0.4 }}
                className="grid grid-cols-3 gap-3"
              >
                <div className="rounded-xl border border-[#1B1716]/10 bg-[#FBF8F2] p-4 space-y-1.5">
                  <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#5C524E]">
                    <Thermometer className="h-3.5 w-3.5 text-[#4A121C]" />
                    Подача
                  </span>
                  <p className="font-editorial text-xl text-[#1B1716]">
                    {wine.servingTemp}
                  </p>
                </div>

                <div className="rounded-xl border border-[#1B1716]/10 bg-[#FBF8F2] p-4 space-y-1.5">
                  <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#5C524E]">
                    <Clock className="h-3.5 w-3.5 text-[#4A121C]" />
                    Декантация
                  </span>
                  <p className="font-editorial text-xl text-[#1B1716]">
                    {wine.decanting}
                  </p>
                </div>

                <div className="rounded-xl border border-[#1B1716]/10 bg-[#FBF8F2] p-4 space-y-1.5">
                  <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#5C524E]">
                    <Droplets className="h-3.5 w-3.5 text-[#4A121C]" />
                    Крепость
                  </span>
                  <p className="font-editorial text-xl text-[#1B1716]">
                    {wine.alcohol}
                  </p>
                </div>
              </motion.div>

              {/* Aroma notes */}
              <div className="space-y-3">
                <h3 className="flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#5C524E]">
                  <Sparkles className="h-3.5 w-3.5 text-[#9A7B4F]" />
                  Ароматический букет
                </h3>
                <div className="flex flex-wrap gap-2">
                  {wine.aromas.map((aroma, index) => (
                    <motion.span
                      key={aroma}
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.24 + index * 0.04, duration: 0.3 }}
                      className="rounded-full border border-[#4A121C]/18 bg-[#FBF8F2] px-3.5 py-1.5 text-xs text-[#1B1716]"
                    >
                      {aroma}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Structure & balance bars */}
              <div className="space-y-3.5">
                <h3 className="text-[11px] uppercase tracking-[0.26em] text-[#5C524E]">
                  Архитектура вкуса
                </h3>
                <div className="space-y-3">
                  {STRUCTURE_LABELS.map(({ key, label }, i) => {
                    const value = wine.structure[key];
                    return (
                      <div key={key} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-[#5C524E]">{label}</span>
                          <span className="font-medium text-[#1B1716]">
                            {value}%
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-[#1B1716]/10 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${value}%` }}
                            transition={{
                              delay: 0.28 + i * 0.06,
                              duration: 0.65,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="h-full rounded-full"
                            style={{ backgroundColor: wine.accentHex }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Gastronomic pairings */}
              <div className="space-y-3">
                <h3 className="flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#5C524E]">
                  <UtensilsCrossed className="h-3.5 w-3.5 text-[#4A121C]" />
                  Гастрономическое сопровождение
                </h3>
                <ul className="space-y-2">
                  {wine.pairings.map((pairing) => (
                    <li
                      key={pairing}
                      className="flex items-center gap-3 rounded-lg border border-[#1B1716]/8 bg-[#FBF8F2]/80 px-4 py-2.5 text-sm text-[#1B1716]"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: wine.accentHex }}
                      />
                      {pairing}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sticky pricing & reservation CTA footer */}
            <div className="border-t border-[#1B1716]/12 bg-[#EFE7D8]/90 px-7 sm:px-9 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#5C524E]">
                  Бутылка 750 мл / Бокал 125 мл
                </p>
                <div className="flex items-baseline gap-2.5 mt-0.5">
                  <span className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1B1716]">
                    {wine.priceBottle}
                  </span>
                  <span className="text-xs text-[#5C524E]">
                    / {wine.priceGlass}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onReserveBottle}
                className="rounded-full bg-[#4A121C] px-6 py-3 text-[11px] uppercase tracking-[0.24em] font-medium text-[#F6F1E7] hover:bg-[#6B1D2B] transition-colors cursor-pointer"
              >
                Отложить к столу
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
