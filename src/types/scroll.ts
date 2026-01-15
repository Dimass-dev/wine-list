export type WineCategory = 'white' | 'rose' | 'red';

export type BottleSilhouette = 'bordeaux' | 'burgundy' | 'alsace' | 'champagne';

export interface ScrollState {
  progress: number;
  heroProgress: number;
  terroirProgress: number;
  catalogProgress: number;
  footerProgress: number;
  velocity: number;
  pointerX: number;
  pointerY: number;
  activeChapter: number;
  activeCategory: WineCategory;
  activeBottle: BottleSilhouette;
}

export function createInitialScrollState(): ScrollState {
  return {
    progress: 0,
    heroProgress: 0,
    terroirProgress: 0,
    catalogProgress: 0,
    footerProgress: 0,
    velocity: 0,
    pointerX: 0,
    pointerY: 0,
    activeChapter: 0,
    activeCategory: 'red',
    activeBottle: 'bordeaux',
  };
}
