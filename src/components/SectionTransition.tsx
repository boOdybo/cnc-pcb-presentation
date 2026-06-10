// SectionTransition is now handled inline in App.tsx
// This file is kept for backwards compatibility
import { motion } from 'framer-motion';

interface SectionTransitionProps {
  slideIndex: number;
  sectionId: string;
  sectionNum: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export default function SectionTransition({
  sectionNum, title, description, icon,
}: SectionTransitionProps) {
  return (
    <div className="section-transition-slide">
      <div className="bg-grid" />
      <div className="relative z-10 flex flex-col items-center text-center gap-6">
        <motion.div
          className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl"
          style={{ background: 'var(--bg-glass)', border: '2px solid var(--accent)' }}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.6, type: 'spring', bounce: 0.4 }}
        >
          {icon}
        </motion.div>
        <span className="text-label" style={{ letterSpacing: '4px' }}>{sectionNum}</span>
        <h2 className="text-section-title" style={{ color: 'var(--text-primary)' }}>{title}</h2>
        <p className="text-body" style={{ maxWidth: 600 }}>{description}</p>
        <motion.div
          className="h-1 rounded-full mt-4"
          style={{ background: 'linear-gradient(90deg, transparent, var(--accent), transparent)' }}
          initial={{ width: 0 }} animate={{ width: 200 }} transition={{ delay: 0.6, duration: 0.8 }}
        />
      </div>
    </div>
  );
}
