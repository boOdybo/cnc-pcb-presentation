import { usePresentation } from '../core/PresentationEngine';
import { SECTIONS } from '../core/types';

export default function ProgressBar() {
  const { currentSlide, totalSlides, currentSection } = usePresentation();
  const progress = ((currentSlide + 1) / totalSlides) * 100;

  return (
    <div className="progress-bar-container">
      {/* Section indicators */}
      <div className="absolute top-0 left-0 right-0 h-full flex">
        {SECTIONS.map((section, i) => {
          const sectionWidth = (section.presenterCount / 31) * 100;
          const isActive = section.id === currentSection.id;
          return (
            <div
              key={section.id}
              className="h-full relative transition-all duration-300"
              style={{
                width: `${sectionWidth}%`,
                borderLeft: i > 0 ? '1px solid var(--color-border-light)' : 'none',
              }}
              title={section.title}
            >
              {isActive && (
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold whitespace-nowrap px-2 py-0.5 rounded"
                  style={{ color: 'var(--accent)', background: 'var(--bg-primary)' }}>
                  {section.title}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Progress fill */}
      <div
        className="progress-bar-fill"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
