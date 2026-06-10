import { type ReactNode } from 'react';

/* ═══════════════════════════════════════
   SlideLayout — Adapted to new architecture
   Now uses slide-viewport/slide-content CSS system
   No longer does conditional rendering (App.tsx handles that via switch/case)
   ═══════════════════════════════════════ */
interface SlideLayoutProps {
  children: ReactNode;
  sectionId: string;
  slideIndex: number;
  presenterName: string;
  title: string;
  titleAccent?: string;
  category: string;
  icon: ReactNode;
  variant?: 'default' | 'dark' | 'full';
  className?: string;
}

export default function SlideLayout({
  children,
  presenterName,
  title,
  titleAccent,
  category,
  icon,
  className = '',
}: SlideLayoutProps) {

  return (
    <div className={`slide-viewport ${className}`}>
      <div className="bg-grid" />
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
