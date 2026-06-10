import { createContext, useContext, useState, useCallback, useEffect, useRef, type ReactNode } from 'react';
import { FragmentContext } from './FragmentContext';

/* ═══════════════════════════════════════
   TYPES
   ═══════════════════════════════════════ */
export type Theme = 'dark' | 'light' | 'cyber' | 'academic' | 'ocean' | 'sunset' | 'rose' | 'forest' | 'midnight' | 'mono';

export interface SectionInfo {
  id: string;
  title: string;
  icon: string;
  slides: number;
}

/* ═══════════════════════════════════════
   SECTIONS — 8 Sections
   ═══════════════════════════════════════ */
export const SECTIONS: SectionInfo[] = [
  { id: 'introduction', title: 'المقدمة', icon: '📋', slides: 6 },
  { id: 'mechanical', title: 'الأجزاء الميكانيكية', icon: '⚙️', slides: 11 },
  { id: 'electronics', title: 'الأجزاء الإلكترونية', icon: '🔌', slides: 5 },
  { id: 'design', title: 'التصميم', icon: '✏️', slides: 7 },
  { id: 'preparation', title: 'التجهيز', icon: '📄', slides: 11 },
  { id: 'operation', title: 'التشغيل', icon: '▶️', slides: 11 },
  { id: 'troubleshooting', title: 'الأعطال والحلول', icon: '⚠️', slides: 11 },
  { id: 'conclusion', title: 'الخاتمة', icon: '🏆', slides: 4 },
];

/* ═══════════════════════════════════════
   CONTEXT
   ═══════════════════════════════════════ */
interface PresentationContextType {
  currentSlide: number;
  totalSlides: number;
  direction: 'next' | 'prev';
  theme: Theme;
  navVisible: boolean;
  fragmentIndex: number;
  totalFragments: number;
  progress: number;
  currentSection: SectionInfo;
  next: () => void;
  prev: () => void;
  goTo: (index: number) => void;
  setTheme: (t: Theme) => void;
  cycleTheme: () => void;
  toggleNav: () => void;
  toggleFullscreen: () => void;
  setTotalFragments: (n: number) => void;
}

const PresentationContext = createContext<PresentationContextType | null>(null);

export function usePresentation() {
  const ctx = useContext(PresentationContext);
  if (!ctx) throw new Error('usePresentation must be used inside PresentationProvider');
  return ctx;
}

/* ═══════════════════════════════════════
   PROVIDER
   ═══════════════════════════════════════ */
interface ProviderProps {
  children: ReactNode;
  totalSlideCount: number;
}

export function PresentationProvider({ children, totalSlideCount }: ProviderProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [theme, setThemeState] = useState<Theme>(() => {
    const saved = localStorage.getItem('cnc-pres-theme');
    return (saved as Theme) || 'dark';
  });
  const [navVisible, setNavVisible] = useState(true);
  const [fragmentIndex, setFragmentIndex] = useState(0);
  const [totalFragments, setTotalFragmentsState] = useState(0);

  const stateRef = useRef({ currentSlide, fragmentIndex, totalFragments });
  stateRef.current = { currentSlide, fragmentIndex, totalFragments };

  // Compute current section
  const getSectionInfo = (slideIndex: number): SectionInfo => {
    let acc = 0;
    for (const sec of SECTIONS) {
      if (slideIndex < acc + sec.slides) return sec;
      acc += sec.slides;
    }
    return SECTIONS[SECTIONS.length - 1];
  };

  const currentSection = getSectionInfo(currentSlide);
  const progress = ((currentSlide + 1) / totalSlideCount) * 100;

  // Navigation
  const goTo = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(index, totalSlideCount - 1));
    setDirection(clamped > stateRef.current.currentSlide ? 'next' : 'prev');
    setCurrentSlide(clamped);
    setFragmentIndex(0);
    setTotalFragmentsState(0);
  }, [totalSlideCount]);

  const next = useCallback(() => {
    const s = stateRef.current;
    // If there are unrevealed fragments, reveal next one
    if (s.fragmentIndex < s.totalFragments) {
      setFragmentIndex(s.fragmentIndex + 1);
      return;
    }
    // Otherwise go to next slide
    if (s.currentSlide >= totalSlideCount - 1) return;
    setDirection('next');
    setCurrentSlide(s.currentSlide + 1);
    setFragmentIndex(0);
    setTotalFragmentsState(0);
  }, [totalSlideCount]);

  const prev = useCallback(() => {
    const s = stateRef.current;
    // If fragments are revealed, hide last one
    if (s.fragmentIndex > 0) {
      setFragmentIndex(s.fragmentIndex - 1);
      return;
    }
    // Otherwise go to previous slide
    if (s.currentSlide <= 0) return;
    setDirection('prev');
    setCurrentSlide(s.currentSlide - 1);
    setFragmentIndex(0);
    setTotalFragmentsState(0);
  }, []);

  const setTotalFragments = useCallback((count: number) => {
    setTotalFragmentsState(prev => prev === count ? prev : count);
  }, []);

  // Theme
  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    localStorage.setItem('cnc-pres-theme', t);
  }, []);

  const cycleTheme = useCallback(() => {
    const themes: Theme[] = ['dark', 'light', 'cyber', 'academic', 'ocean', 'sunset', 'rose', 'forest', 'midnight', 'mono'];
    setThemeState(prev => {
      const i = themes.indexOf(prev);
      const next = themes[(i + 1) % themes.length];
      localStorage.setItem('cnc-pres-theme', next);
      return next;
    });
  }, []);

  const toggleNav = useCallback(() => setNavVisible(v => !v), []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      switch (e.key) {
        case 'ArrowRight': prev(); break; // RTL
        case 'ArrowLeft': next(); break;  // RTL
        case 'ArrowDown': case ' ': case 'Enter': e.preventDefault(); next(); break;
        case 'ArrowUp': e.preventDefault(); prev(); break;
        case 'Home': goTo(0); break;
        case 'End': goTo(totalSlideCount - 1); break;
        case 'f': case 'F': toggleFullscreen(); break;
        case 't': case 'T': cycleTheme(); break;
        case 'n': case 'N': toggleNav(); break;
        case 'Escape':
          if (document.fullscreenElement) document.exitFullscreen();
          break;
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [next, prev, goTo, totalSlideCount, toggleFullscreen, cycleTheme, toggleNav]);

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('dir', 'rtl');
  }, [theme]);

  // URL hash sync
  useEffect(() => {
    window.location.hash = `#/slide/${currentSlide + 1}`;
  }, [currentSlide]);

  useEffect(() => {
    const hash = window.location.hash;
    const match = hash.match(/#\/slide\/(\d+)/);
    if (match) {
      const n = parseInt(match[1]) - 1;
      if (n >= 0 && n < totalSlideCount) goTo(n);
    }
  }, []); // eslint-disable-line

  const ctxValue: PresentationContextType = {
    currentSlide, totalSlides: totalSlideCount, direction, theme, navVisible,
    fragmentIndex, totalFragments, progress, currentSection,
    next, prev, goTo, setTheme, cycleTheme, toggleNav, toggleFullscreen, setTotalFragments,
  };

  return (
    <PresentationContext.Provider value={ctxValue}>
      <FragmentContext.Provider value={{ fragmentIndex, setTotalFragments }}>
        {children}
      </FragmentContext.Provider>
    </PresentationContext.Provider>
  );
}
