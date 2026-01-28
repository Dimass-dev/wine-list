import { useState, useEffect, useRef } from 'react';
import type { FormEvent, MutableRefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, Calendar, Check, Clock, MapPin, Users } from 'lucide-react';
import type { ScrollState } from '../types/scroll';

gsap.registerPlugin(ScrollTrigger);

interface FooterSectionProps {
  scrollStateRef: MutableRefObject<ScrollState>;
  onScrollTop: () => void;
}

export function FooterSection({ scrollStateRef, onScrollTop }: FooterSectionProps) {
  const footerRef = useRef<HTMLElement>(null);
  const [guestName, setGuestName] = useState('');
  const [date, setDate] = useState('2026-01-30');
  const [guests, setGuests] = useState('2 гостя');
  const [preference, setPreference] = useState('Дегустация Гран Крю');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top bottom',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          scrollStateRef.current.footerProgress = self.progress;
        },
      });
    }, el);

    return () => ctx.revert();
  }, [scrollStateRef]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    setSubmitted(true);
  };

  return (
    <footer
      ref={footerRef}
      id="reserve"
      className="relative z-20 bg-[#23090E] text-[#F6F1E7] pt-24 pb-12 px-6 sm:px-10 lg:px-14 overflow-hidden"
    >
      {/* Warm cellar glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full opacity-30"
        style={{
          background:
            'radial-gradient(circle, rgba(154, 123, 79, 0.75) 0%, rgba(154, 123, 79, 0.22) 38%, transparent 72%)',
        }}
      />

      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 pb-20 border-b border-[#F6F1E7]/15">
          {/* Left editorial CTA */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#D7BE96]">
              Частная дегустация и ужин
            </p>
            <h2 className="font-editorial text-4xl sm:text-6xl leading-[0.95] font-normal text-[#F6F1E7]">
              Забронируйте стол
              <span className="block italic text-[#D7BE96]">в винном зале</span>
            </h2>
            <p className="max-w-lg text-sm sm:text-[15px] leading-relaxed text-[#F6F1E7]/75">
              Шеф-сомелье подготовит индивидуальный винный пейринг или откроет
              редкие бутылки из закрытого архива с помощью системы Coravin.
              Декантируем выбранные миллезимы за час до вашего прихода.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 text-xs text-[#F6F1E7]/75">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#D7BE96] mt-0.5 shrink-0" />
                <div>
                  <p className="uppercase tracking-[0.2em] text-[#F6F1E7] font-medium">
                    Адрес погреба
                  </p>
                  <p className="mt-1">Патриаршие пруды, Малая Бронная, 18</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-4 w-4 text-[#D7BE96] mt-0.5 shrink-0" />
                <div>
                  <p className="uppercase tracking-[0.2em] text-[#F6F1E7] font-medium">
                    Часы работы
                  </p>
                  <p className="mt-1">Вт–Вс: 17:00 — 00:00 · Пн — закрыт</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right reservation form */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#F6F1E7]/15 bg-[#F6F1E7]/[0.04] p-7 sm:p-9 backdrop-blur-sm">
              {submitted ? (
                <div className="py-10 text-center space-y-5">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#D7BE96]/20 text-[#D7BE96]">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="font-editorial text-3xl text-[#F6F1E7]">
                    Запрос принят, {guestName}
                  </h3>
                  <p className="text-sm text-[#F6F1E7]/75 max-w-md mx-auto">
                    Мы зарезервировали стол на {date} ({guests}) с акцентом на «{preference}».
                    Сомелье свяжется с вами для подтверждения деталей.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setGuestName('');
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-[#D7BE96]/40 px-6 py-2.5 text-xs uppercase tracking-[0.22em] text-[#D7BE96] hover:bg-[#D7BE96]/10 transition-colors cursor-pointer"
                  >
                    Изменить бронь
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-center justify-between border-b border-[#F6F1E7]/12 pb-4">
                    <span className="font-editorial text-2xl italic text-[#F6F1E7]">
                      Резерв стола
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.26em] text-[#D7BE96]">
                      Консьерж сомелье
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block space-y-1.5">
                      <span className="text-[10px] uppercase tracking-[0.24em] text-[#F6F1E7]/65">
                        Имя гостя
                      </span>
                      <input
                        type="text"
                        required
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="Александр Волков"
                        className="w-full rounded-lg border border-[#F6F1E7]/18 bg-[#18060A]/60 px-4 py-3 text-sm text-[#F6F1E7] placeholder:text-[#F6F1E7]/35 focus:border-[#D7BE96] focus:outline-none transition-colors"
                      />
                    </label>

                    <label className="block space-y-1.5">
                      <span className="text-[10px] uppercase tracking-[0.24em] text-[#F6F1E7]/65 flex items-center gap-1.5">
                        <Calendar className="h-3 w-3 text-[#D7BE96]" />
                        Дата визита
                      </span>
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full rounded-lg border border-[#F6F1E7]/18 bg-[#18060A]/60 px-4 py-3 text-sm text-[#F6F1E7] focus:border-[#D7BE96] focus:outline-none transition-colors"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block space-y-1.5">
                      <span className="text-[10px] uppercase tracking-[0.24em] text-[#F6F1E7]/65 flex items-center gap-1.5">
                        <Users className="h-3 w-3 text-[#D7BE96]" />
                        Персоны
                      </span>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="w-full rounded-lg border border-[#F6F1E7]/18 bg-[#18060A]/90 px-4 py-3 text-sm text-[#F6F1E7] focus:border-[#D7BE96] focus:outline-none transition-colors"
                      >
                        <option value="2 гостя">2 гостя</option>
                        <option value="4 гостя">4 гостя</option>
                        <option value="6 гостей · Кабинет">6 гостей · Кабинет</option>
                        <option value="8+ · Винный погреб">8+ · Винный погреб</option>
                      </select>
                    </label>

                    <label className="block space-y-1.5">
                      <span className="text-[10px] uppercase tracking-[0.24em] text-[#F6F1E7]/65">
                        Формат вечера
                      </span>
                      <select
                        value={preference}
                        onChange={(e) => setPreference(e.target.value)}
                        className="w-full rounded-lg border border-[#F6F1E7]/18 bg-[#18060A]/90 px-4 py-3 text-sm text-[#F6F1E7] focus:border-[#D7BE96] focus:outline-none transition-colors"
                      >
                        <option value="Дегустация Гран Крю">Дегустация Гран Крю</option>
                        <option value="Ужин с винным пейрингом">Ужин с винным пейрингом</option>
                        <option value="Аперитив и белые вина">Аперитив и белые вина</option>
                      </select>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#F6F1E7] px-6 py-3.5 text-xs uppercase tracking-[0.26em] font-semibold text-[#4A121C] transition-all duration-300 hover:bg-[#D7BE96] hover:text-[#1B1716] cursor-pointer"
                  >
                    Подтвердить бронирование
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom bar with smooth scroll-to-top button */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-[#F6F1E7]/55">
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6">
            <span className="font-editorial text-lg text-[#F6F1E7] tracking-wide">
              Maison de Terroir
            </span>
            <span className="hidden sm:inline">·</span>
            <span>Чрезмерное употребление алкоголя вредит вашему здоровью · 18+</span>
          </div>

          <button
            type="button"
            onClick={onScrollTop}
            className="group inline-flex items-center gap-3 rounded-full border border-[#F6F1E7]/20 px-5 py-2.5 text-[11px] uppercase tracking-[0.24em] text-[#F6F1E7] hover:border-[#D7BE96] hover:text-[#D7BE96] transition-colors cursor-pointer"
          >
            <span>Наверх</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
