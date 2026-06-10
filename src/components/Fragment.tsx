import { useContext, type ReactNode } from 'react';
import { FragmentContext } from '../core/FragmentContext';

type Anim = 'fade-up' | 'fade-left' | 'fade-right' | 'scale-in' | 'zoom' | 'flip' | 'grow-up';

interface FragmentProps {
  /** Fragment order index (0-based). Fragment is visible when fragmentIndex >= index */
  index: number;
  /** Animation variant. Default: fade-up */
  animation?: Anim;
  /** Additional CSS class */
  className?: string;
  /** Inline styles */
  style?: React.CSSProperties;
  children: ReactNode;
}

/**
 * Progressive reveal wrapper. Wraps content that appears
 * one-by-one when user presses Space. Pure CSS transitions.
 */
export function Fragment({ index, animation, className = '', style, children }: FragmentProps) {
  const { fragmentIndex } = useContext(FragmentContext);
  const isVisible = fragmentIndex >= index + 1; // +1 because fragmentIndex starts at 0 (nothing shown)
  const animClass = animation || 'fade-up';

  // Map animation name to CSS class
  const cssClass = animClass === 'fade-up' ? '' : animClass;

  return (
    <div
      className={`fragment ${cssClass} ${isVisible ? 'visible' : ''} ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}
