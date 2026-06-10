import { motion, AnimatePresence } from 'framer-motion';
import { type ReactNode, useState } from 'react';

/* ========================================
   FlipCard — Clickable card that flips
   ======================================== */
interface FlipCardProps {
  frontIcon: ReactNode;
  frontTitle: string;
  frontSubtitle?: string;
  backContent: ReactNode;
  color?: string;
  height?: string;
}

export function FlipCard({ frontIcon, frontTitle, frontSubtitle, backContent, color = 'var(--accent)', height = '180px' }: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="flip-card-container" style={{ height }} onClick={() => setFlipped(!flipped)}>
      <div className={`flip-card-inner ${flipped ? 'flipped' : ''}`}>
        <div className="flip-card-front" style={{ borderColor: flipped ? 'transparent' : color }}>
          <div style={{ color, fontSize: '2rem', marginBottom: '8px' }}>{frontIcon}</div>
          <h4 className="font-cairo font-bold text-slide-md" style={{ color: 'var(--text-primary)' }}>{frontTitle}</h4>
          {frontSubtitle && (
            <p className="text-slide-sm mt-1" style={{ color: 'var(--text-muted)' }}>{frontSubtitle}</p>
          )}
          <span className="text-slide-sm mt-2" style={{ color: 'var(--text-muted)', opacity: 0.6 }}>اضغط للتفاصيل ↻</span>
        </div>
        <div className="flip-card-back" style={{ borderColor: color }}>
          <div className="text-slide-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {backContent}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ========================================
   TabPanel — Tabbed content switcher
   ======================================== */
interface TabItem {
  label: string;
  icon?: ReactNode;
  content: ReactNode;
}

interface TabPanelProps {
  tabs: TabItem[];
  className?: string;
}

export function TabPanel({ tabs, className = '' }: TabPanelProps) {
  const [active, setActive] = useState(0);

  return (
    <div className={`flex flex-col gap-3 flex-1 ${className}`}>
      <div className="tab-bar">
        {tabs.map((tab, i) => (
          <button
            key={i}
            className={`tab-btn ${i === active ? 'active' : ''}`}
            onClick={() => setActive(i)}
          >
            {tab.icon && <span className="inline-block ml-1">{tab.icon}</span>}
            {tab.label}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          className="flex-1 rounded-xl p-4"
          style={{ background: 'var(--bg-glass)', border: '1px solid var(--border)' }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          {tabs[active].content}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ========================================
   InteractiveTimeline — Clickable timeline
   ======================================== */
interface TimelineStep {
  title: string;
  description: string;
  icon?: string;
}

interface InteractiveTimelineProps {
  steps: TimelineStep[];
  title?: string;
}

export function InteractiveTimeline({ steps, title }: InteractiveTimelineProps) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col gap-3 flex-1">
      {title && (
        <h3 className="text-slide-lg font-bold font-cairo" style={{ color: 'var(--accent)' }}>{title}</h3>
      )}
      <div className="flex gap-4 flex-1 min-h-0">
        {/* Timeline track */}
        <div className="timeline-track flex-shrink-0" style={{ width: '240px' }}>
          {steps.map((step, i) => (
            <div
              key={i}
              className={`timeline-item ${i === active ? 'active' : ''}`}
              onClick={() => setActive(i)}
            >
              <motion.div
                className="rounded-lg p-2.5"
                style={{
                  background: i === active ? 'var(--accent-glow)' : 'transparent',
                  border: i === active ? '1px solid var(--accent)' : '1px solid transparent',
                }}
                animate={{ scale: i === active ? 1.02 : 1 }}
              >
                <div className="flex items-center gap-2">
                  {step.icon && <span className="text-lg">{step.icon}</span>}
                  <span className={`text-slide-sm font-bold ${i === active ? '' : ''}`}
                    style={{ color: i === active ? 'var(--accent)' : 'var(--text-muted)' }}>
                    {step.title}
                  </span>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Detail panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="flex-1 rounded-xl p-5"
            style={{ background: 'var(--bg-glass)', border: '1px solid var(--border)' }}
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 15 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center gap-3 mb-3">
              {steps[active].icon && <span className="text-2xl">{steps[active].icon}</span>}
              <h4 className="text-slide-md font-bold font-cairo" style={{ color: 'var(--text-primary)' }}>
                {steps[active].title}
              </h4>
              <span className="text-slide-sm px-2 py-0.5 rounded-lg"
                style={{ background: 'var(--accent-glow)', color: 'var(--accent)' }}>
                {active + 1}/{steps.length}
              </span>
            </div>
            <p className="text-slide-md leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {steps[active].description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ========================================
   AnimatedDiagram — Flow diagram
   ======================================== */
interface DiagramNode {
  label: string;
  icon?: string;
  detail?: string;
}

interface AnimatedDiagramProps {
  nodes: DiagramNode[];
  title?: string;
}

export function AnimatedDiagram({ nodes, title }: AnimatedDiagramProps) {
  const [activeNode, setActiveNode] = useState<number | null>(null);

  return (
    <div className="flex flex-col gap-3">
      {title && (
        <h4 className="text-slide-md font-bold font-cairo" style={{ color: 'var(--accent)' }}>{title}</h4>
      )}
      <div className="diagram-flow flex-wrap justify-center">
        {nodes.map((node, i) => (
          <div key={i} className="flex items-center gap-2">
            <motion.div
              className={`diagram-node cursor-pointer ${activeNode === i ? 'active' : ''}`}
              onClick={() => setActiveNode(activeNode === i ? null : i)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
            >
              {node.icon && <div className="text-lg mb-1">{node.icon}</div>}
              <div className="text-slide-sm">{node.label}</div>
            </motion.div>
            {i < nodes.length - 1 && (
              <motion.span
                className="diagram-arrow"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.15 + 0.1 }}
              >
                ←
              </motion.span>
            )}
          </div>
        ))}
      </div>
      <AnimatePresence>
        {activeNode !== null && nodes[activeNode].detail && (
          <motion.div
            className="rounded-lg p-3 text-slide-sm"
            style={{
              background: 'var(--accent-glow)',
              border: '1px solid var(--accent)',
              color: 'var(--text-secondary)',
            }}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <strong style={{ color: 'var(--accent)' }}>{nodes[activeNode].label}:</strong>{' '}
            {nodes[activeNode].detail}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ========================================
   HotspotImage — Image with clickable spots
   ======================================== */
interface Hotspot {
  x: number; // percentage
  y: number; // percentage
  label: string;
  description: string;
}

interface HotspotImageProps {
  src: string;
  alt: string;
  hotspots: Hotspot[];
}

export function HotspotImage({ src, alt, hotspots }: HotspotImageProps) {
  const [activeSpot, setActiveSpot] = useState<number | null>(null);

  return (
    <div className="relative rounded-xl overflow-hidden border border-[var(--border)] flex-1">
      <img src={src} alt={alt} className="w-full h-full object-cover" />
      {hotspots.map((spot, i) => (
        <div key={i}>
          <motion.button
            className="absolute w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold z-10"
            style={{
              left: `${spot.x}%`,
              top: `${spot.y}%`,
              transform: 'translate(-50%, -50%)',
              background: activeSpot === i ? 'var(--accent)' : 'rgba(72, 202, 228, 0.7)',
              color: 'var(--bg-primary)',
              border: '2px solid var(--text-primary)',
            }}
            onClick={() => setActiveSpot(activeSpot === i ? null : i)}
            whileHover={{ scale: 1.2 }}
            animate={activeSpot === i ? {} : { scale: [1, 1.15, 1] }}
            transition={activeSpot === i ? {} : { repeat: Infinity, duration: 2, delay: i * 0.3 }}
          >
            {i + 1}
          </motion.button>
          <AnimatePresence>
            {activeSpot === i && (
              <motion.div
                className="absolute z-20 p-3 rounded-lg max-w-[200px]"
                style={{
                  left: `${Math.min(spot.x + 3, 70)}%`,
                  top: `${spot.y}%`,
                  background: 'var(--bg-card)',
                  border: '1px solid var(--accent)',
                  boxShadow: 'var(--shadow-elevated)',
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
              >
                <h5 className="text-slide-sm font-bold mb-1" style={{ color: 'var(--accent)' }}>{spot.label}</h5>
                <p className="text-slide-sm" style={{ color: 'var(--text-secondary)' }}>{spot.description}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

/* ========================================
   StatCard — Animated stat display
   ======================================== */
interface StatCardProps {
  icon: string;
  value: string;
  label: string;
  color?: string;
  delay?: number;
}

export function StatCard({ icon, value, label, color = 'var(--accent)', delay = 0 }: StatCardProps) {
  return (
    <motion.div
      className="p-3 rounded-xl text-center"
      style={{ background: 'var(--bg-glass)', border: '1px solid var(--border)' }}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{ scale: 1.03, borderColor: color }}
    >
      <div className="text-2xl mb-1">{icon}</div>
      <div className="text-slide-md font-bold" style={{ color }}>{value}</div>
      <div className="text-slide-sm" style={{ color: 'var(--text-muted)' }}>{label}</div>
    </motion.div>
  );
}
