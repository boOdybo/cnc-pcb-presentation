import { type ReactNode } from 'react';
import { Fragment } from './Fragment';
import { useFragments } from '../core/FragmentContext';

/* ═══════════════════════════════════════
   SlideWrapper — Adapts slides to new architecture
   Replaces the old SlideLayout but uses new CSS system
   ═══════════════════════════════════════ */
interface SlideWrapperProps {
  children: ReactNode;
  presenterName: string;
  title: string;
  titleAccent?: string;
  category: string;
  icon: ReactNode;
  slideNum?: string;
  fragmentCount?: number;
}

export default function SlideWrapper({
  children,
  presenterName,
  title,
  titleAccent,
  category,
  icon,
  slideNum,
  fragmentCount = 0,
}: SlideWrapperProps) {
  if (fragmentCount > 0) {
    useFragments(fragmentCount);
  }

  return (
    <div className="slide-viewport">
      <div className="bg-grid" />
      {slideNum && <div className="section-number">{slideNum}</div>}

      <div className="slide-content">
        {/* Header */}
        <div className="slide-header">
          <div className="slide-title-text">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: 'var(--accent-glow)', color: 'var(--accent)' }}>
              {icon}
            </div>
            {title}
            {titleAccent && <span className="accent"> {titleAccent}</span>}
          </div>
          <div className="flex items-center gap-3">
            <span className="slide-category">{category}</span>
            <div className="presenter-badge">
              <span className="badge-dot" />
              <span>{presenterName}</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {children}
        </div>

        {/* Footer */}
        <div className="slide-footer">
          <span>جامعة سوهاج — كلية التكنولوجيا والتعليم</span>
          <span>PCB CNC Milling Machine</span>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════
   Re-export Fragment for convenience
   ═══════════════════════════════════════ */
export { Fragment };
