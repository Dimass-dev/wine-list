import { useCallback, useEffect, useRef } from 'react';
import type { MutableRefObject } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ScrollState } from '../types/scroll';

gsap.registerPlugin(ScrollTrigger);

export function useLenisGsap(scrollStateRef: MutableRefObject<ScrollState>) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    const onScroll = (instance: Lenis) => {
      ScrollTrigger.update();
      scrollStateRef.current.progress = instance.progress;
      scrollStateRef.current.velocity = instance.velocity;
    };

    lenis.on('scroll', onScroll);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      scrollStateRef.current.pointerX = nx;
      scrollStateRef.current.pointerY = ny;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener('pointermove', handlePointerMove);
      gsap.ticker.remove(tickerFn);
      lenis.off('scroll', onScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [scrollStateRef]);

  const scrollTo = useCallback((target: string | number | HTMLElement, offset = 0) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset, duration: 1.4 });
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' });
    }
  }, []);

  const pauseScroll = useCallback((paused: boolean) => {
    if (!lenisRef.current) return;
    if (paused) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, []);

  return { scrollTo, pauseScroll };
}
