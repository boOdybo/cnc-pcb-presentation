import { motion } from 'framer-motion';
import { GraduationCap, Cpu, Users, Sparkles } from 'lucide-react';
import { Fragment } from '../../components/Fragment';
import { useFragments } from '../../core/FragmentContext';

const TEAM_MEMBERS = [
  'آية فاروق', 'مها صبري', 'ميرنا رجا', 'نور الهدى', 'ميرنا شريف',
  'مروة', 'أمل سامي', 'هدير', 'زينب حجاج', 'زينب المعز',
  'رنيا', 'آية صلاح', 'أحمد محمد', 'مروة عبد العال', 'منار محمد',
  'رحمة عرفة', 'إسلام', 'ناهد', 'دعاء', 'هبة',
  'ميرنا مكرم', 'كيرمينا', 'شاهندا', 'أميرة مكاوي', 'ضحى سيد',
  'علي', 'رضوى', 'نانسي', 'شيماء', 'أحمد أشرف', 'يوستينا',
];

const SUPERVISORS = [
  'أ.د/ أحمد محمد سيد منتصر',
  'أ.م.د/ رشا سيد قاسم أحمد',
  'د/ هبةالله حسين أحمد الزهري',
];

export default function CoverSlide({ slideIndex: _si }: { slideIndex: number }) {
  useFragments(5);

  return (
    <div className="slide-viewport">
      <div className="bg-grid" />
      <div className="bg-radial" />

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: 4 + i * 3, height: 4 + i * 3,
            background: 'var(--accent)',
            opacity: 0.15 + i * 0.03,
            left: `${15 + i * 14}%`, top: `${20 + (i % 3) * 25}%`,
          }}
          animate={{ y: [0, -20, 0], opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      <div className="slide-content items-center text-center" style={{ justifyContent: 'center' }}>
        {/* University Badge */}
        <Fragment index={0} animation="scale-in">
          <div className="flex items-center gap-4 p-4 rounded-xl mb-6" style={{ background: 'var(--bg-glass)', border: '1px solid var(--border)', backdropFilter: 'blur(12px)' }}>
            <div className="w-14 h-14 rounded-xl flex items-center justify-center" style={{ background: 'var(--accent-glow)', border: '2px solid var(--accent)' }}>
              <GraduationCap size={28} style={{ color: 'var(--accent)' }} />
            </div>
            <div className="text-right">
              <div className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>جامعة سوهاج | Sohag University</div>
              <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>كلية التكنولوجيا والتعليم — قسم تكنولوجيا الكهرباء</div>
            </div>
          </div>
        </Fragment>

        {/* Project Badge */}
        <Fragment index={1} animation="zoom">
          <div className="tag mb-4">
            <Sparkles size={16} className="ml-2" />
            مشروع تخرج الفرقة الرابعة — 2024/2025
          </div>
        </Fragment>

        {/* Title */}
        <Fragment index={2} animation="zoom">
          <h1 className="text-hero gradient-text mb-2" style={{ fontWeight: 900, letterSpacing: '-0.03em' }}>
            PCB CNC
          </h1>
          <h1 className="text-section-title mb-4" style={{ color: 'var(--text-primary)' }}>
            Milling Machine
          </h1>
          <p className="text-body mb-8" style={{ maxWidth: 700, margin: '0 auto' }}>
            تصميم وتصنيع ماكينة حفر الدوائر المطبوعة بالتحكم الرقمي — حل هندسي متكامل يجمع بين الميكانيكا والإلكترونيات والبرمجة
          </p>
        </Fragment>

        {/* Supervisors */}
        <Fragment index={3}>
          <div className="glass-card mb-6" style={{ padding: '16px 28px', maxWidth: 600, margin: '0 auto 24px' }}>
            <h3 className="text-sm font-bold mb-2 flex items-center gap-2 justify-center" style={{ color: 'var(--accent)' }}>
              <Users size={16} /> تحت إشراف
            </h3>
            <div className="flex flex-col gap-1">
              {SUPERVISORS.map((sup, i) => (
                <motion.div key={i} className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}
                  initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.1 }}>
                  {sup}
                </motion.div>
              ))}
            </div>
          </div>
        </Fragment>

        {/* Stats + Team */}
        <Fragment index={4}>
          <div className="flex gap-12 mb-6 flex-wrap justify-center">
            {[
              { v: '66', l: 'شريحة' },
              { v: '31', l: 'مهندس/ة' },
              { v: '8', l: 'أقسام' },
              { v: '~60', l: 'دقيقة' },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="stat-value" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>{s.v}</div>
                <div className="stat-label text-xs">{s.l}</div>
              </div>
            ))}
          </div>

          {/* Team grid */}
          <div className="glass-card" style={{ padding: '12px 20px', maxWidth: 900, margin: '0 auto' }}>
            <h3 className="text-xs font-bold mb-2 flex items-center gap-2 justify-center" style={{ color: 'var(--accent)' }}>
              <Cpu size={12} /> فريق العمل — {TEAM_MEMBERS.length} مهندس/ة
            </h3>
            <div className="flex flex-wrap gap-1 justify-center">
              {TEAM_MEMBERS.map((name, i) => (
                <motion.span key={i} className="text-[9px] px-1.5 py-0.5 rounded font-semibold"
                  style={{ background: 'var(--bg-glass)', color: 'var(--text-muted)', border: '1px solid var(--border)' }}
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 + i * 0.02 }}>
                  {name}
                </motion.span>
              ))}
            </div>
          </div>
        </Fragment>
      </div>
    </div>
  );
}
