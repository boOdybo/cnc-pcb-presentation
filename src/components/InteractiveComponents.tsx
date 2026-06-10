import { motion } from 'framer-motion';
import { type ReactNode, useState } from 'react';

/* ========================================
   BulletCard — Animated info card
   ======================================== */
interface BulletCardProps {
  icon: ReactNode;
  title: string;
  children: ReactNode;
  border?: 'gold' | 'green' | 'blue' | 'danger' | 'default';
  delay?: number;
  expandable?: boolean;
  className?: string;
}

export function BulletCard({ icon, title, children, border = 'default', delay = 0, expandable = false, className = '' }: BulletCardProps) {
  const [expanded, setExpanded] = useState(!expandable);
  const borderClass = border === 'default' ? '' : `border-${border}`;

  return (
    <motion.div
      className={`bullet-card ${borderClass} ${expandable ? 'cursor-pointer' : ''} ${className}`}
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.5 }}
      onClick={expandable ? () => setExpanded(!expanded) : undefined}
      whileHover={{ scale: 1.01 }}
    >
      <div className="flex items-center gap-3 mb-2">
        <span style={{ color: 'var(--accent)', fontSize: '1.2rem' }}>{icon}</span>
        <h4 className="text-lg font-bold font-cairo" style={{ color: 'var(--text-primary)' }}>{title}</h4>
        {expandable && (
          <motion.span
            className="mr-auto text-sm"
            style={{ color: 'var(--text-muted)' }}
            animate={{ rotate: expanded ? 90 : 0 }}
          >
            ◀
          </motion.span>
        )}
      </div>
      {expanded && (
        <motion.div
          initial={expandable ? { height: 0, opacity: 0 } : false}
          animate={{ height: 'auto', opacity: 1 }}
          className="text-base leading-relaxed pr-8"
          style={{ color: 'var(--text-secondary)' }}
        >
          {children}
        </motion.div>
      )}
    </motion.div>
  );
}

/* ========================================
   ProConTable — Pros/Cons comparison
   ======================================== */
interface ProConItem {
  text: string;
  detail?: string;
}

interface ProConTableProps {
  pros: ProConItem[];
  cons: ProConItem[];
  prosTitle?: string;
  consTitle?: string;
}

export function ProConTable({ pros, cons, prosTitle = 'المميزات', consTitle = 'العيوب' }: ProConTableProps) {
  return (
    <div className="grid grid-cols-2 gap-4 flex-1">
      {/* Pros */}
      <motion.div
        className="rounded-xl p-5 flex flex-col gap-3"
        style={{ background: 'rgba(45,125,70,0.1)', border: '1px solid rgba(45,125,70,0.3)' }}
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h4 className="text-lg font-bold font-cairo flex items-center gap-2" style={{ color: 'var(--success)' }}>
          <span className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
            style={{ background: 'rgba(45,125,70,0.2)' }}>✓</span>
          {prosTitle}
        </h4>
        {pros.map((item, i) => (
          <motion.div
            key={i}
            className="flex items-start gap-2 text-sm"
            style={{ color: 'var(--text-secondary)' }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
          >
            <span className="mt-1 text-xs" style={{ color: 'var(--success)' }}>●</span>
            <div>
              <span className="font-semibold">{item.text}</span>
              {item.detail && <span className="block text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{item.detail}</span>}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Cons */}
      <motion.div
        className="rounded-xl p-5 flex flex-col gap-3"
        style={{ background: 'rgba(231,76,60,0.08)', border: '1px solid rgba(231,76,60,0.25)' }}
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h4 className="text-lg font-bold font-cairo flex items-center gap-2" style={{ color: 'var(--danger)' }}>
          <span className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
            style={{ background: 'rgba(231,76,60,0.15)' }}>✗</span>
          {consTitle}
        </h4>
        {cons.map((item, i) => (
          <motion.div
            key={i}
            className="flex items-start gap-2 text-sm"
            style={{ color: 'var(--text-secondary)' }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.1 }}
          >
            <span className="mt-1 text-xs" style={{ color: 'var(--danger)' }}>●</span>
            <div>
              <span className="font-semibold">{item.text}</span>
              {item.detail && <span className="block text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{item.detail}</span>}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

/* ========================================
   StepReveal — Click-through steps
   ======================================== */
interface Step {
  title: string;
  content: ReactNode;
  icon?: ReactNode;
}

interface StepRevealProps {
  steps: Step[];
  title?: string;
}

export function StepReveal({ steps, title }: StepRevealProps) {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="flex flex-col gap-4 flex-1">
      {title && (
        <h3 className="text-xl font-bold font-cairo" style={{ color: 'var(--accent)' }}>{title}</h3>
      )}

      {/* Step indicators */}
      <div className="flex items-center gap-2 flex-wrap">
        {steps.map((step, i) => (
          <button
            key={i}
            onClick={() => setActiveStep(i)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold transition-all"
            style={{
              background: i === activeStep ? 'var(--accent)' : 'var(--bg-card)',
              color: i === activeStep ? 'var(--bg-primary)' : i <= activeStep ? 'var(--text-primary)' : 'var(--text-muted)',
              border: `1px solid ${i === activeStep ? 'var(--accent)' : 'var(--border)'}`,
            }}
          >
            <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
              style={{
                background: i === activeStep ? 'var(--bg-primary)' : 'var(--bg-glass)',
                color: i === activeStep ? 'var(--accent)' : 'var(--text-muted)',
              }}>
              {i + 1}
            </span>
            {step.title}
          </button>
        ))}
      </div>

      {/* Active step content */}
      <motion.div
        key={activeStep}
        className="flex-1 rounded-xl p-6"
        style={{ background: 'var(--bg-glass)', border: '1px solid var(--border)' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center gap-3 mb-4">
          {steps[activeStep].icon && (
            <span style={{ color: 'var(--accent)' }}>{steps[activeStep].icon}</span>
          )}
          <h4 className="text-lg font-bold font-cairo" style={{ color: 'var(--text-primary)' }}>
            الخطوة {activeStep + 1}: {steps[activeStep].title}
          </h4>
        </div>
        <div style={{ color: 'var(--text-secondary)' }}>
          {steps[activeStep].content}
        </div>
      </motion.div>

      {/* Navigation */}
      <div className="flex items-center gap-2 justify-center">
        <button
          onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
          disabled={activeStep === 0}
          className="px-4 py-2 rounded-lg text-sm font-semibold transition-all disabled:opacity-30"
          style={{ background: 'var(--bg-card)', color: 'var(--text-primary)', border: '1px solid var(--border)' }}
        >
          ← السابق
        </button>
        <button
          onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
          disabled={activeStep === steps.length - 1}
          className="px-4 py-2 rounded-lg text-sm font-semibold transition-all disabled:opacity-30"
          style={{ background: 'var(--accent)', color: 'var(--bg-primary)' }}
        >
          التالي →
        </button>
      </div>
    </div>
  );
}

/* ========================================
   InteractiveCompare — Before/After
   ======================================== */
interface CompareProps {
  beforeLabel: string;
  afterLabel: string;
  beforeContent: ReactNode;
  afterContent: ReactNode;
}

export function InteractiveCompare({ beforeLabel, afterLabel, beforeContent, afterContent }: CompareProps) {
  const [showAfter, setShowAfter] = useState(false);

  return (
    <div className="flex flex-col gap-4 flex-1">
      <div className="flex items-center gap-2 justify-center">
        <button
          onClick={() => setShowAfter(false)}
          className="px-4 py-2 rounded-lg text-sm font-bold transition-all"
          style={{
            background: !showAfter ? 'var(--danger)' : 'var(--bg-card)',
            color: !showAfter ? 'white' : 'var(--text-muted)',
          }}
        >
          {beforeLabel}
        </button>
        <div className="w-12 h-1 rounded-full" style={{ background: 'var(--border)' }} />
        <button
          onClick={() => setShowAfter(true)}
          className="px-4 py-2 rounded-lg text-sm font-bold transition-all"
          style={{
            background: showAfter ? 'var(--success)' : 'var(--bg-card)',
            color: showAfter ? 'white' : 'var(--text-muted)',
          }}
        >
          {afterLabel}
        </button>
      </div>

      <motion.div
        key={showAfter ? 'after' : 'before'}
        className="flex-1 rounded-xl p-6"
        style={{ background: 'var(--bg-glass)', border: '1px solid var(--border)' }}
        initial={{ opacity: 0, rotateY: showAfter ? -15 : 15 }}
        animate={{ opacity: 1, rotateY: 0 }}
        transition={{ duration: 0.5 }}
      >
        {showAfter ? afterContent : beforeContent}
      </motion.div>
    </div>
  );
}
