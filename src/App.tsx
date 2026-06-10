import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PresentationProvider, usePresentation, type Theme } from './core/PresentationEngine';

// Section 1: Introduction
import { CoverSlide, Slide_01_Intro, Slide_02_WhyProject, Slide_03_Objectives, Slide_04_UsesHistory } from './sections/01-introduction';
import { Slide_05_ProsCons } from './sections/01-introduction/Slide_05';

// Section 2: Mechanical
import {
  Slide_06a_Frame_Overview, Slide_06b_Frame_Components,
  Slide_07a_Stepper_Principle, Slide_07b_Stepper_Specs,
  Slide_08a_Spindle_Overview, Slide_08b_Spindle_Setup,
  Slide_09a_Rails_Overview, Slide_09b_Rails_Comparison,
  Slide_10a_BallScrew_Overview, Slide_10b_BallScrew_Types,
} from './sections/02-mechanical';

// Section 3: Electronics
import {
  Slide_11a_Controller_Overview, Slide_11b_Controller_Pins,
  Slide_12a_Power_Drivers, Slide_12b_LimitSwitches,
} from './sections/03-electronics';

// Section 4: Design
import {
  Slide_13a_TinkerCAD_Intro, Slide_13b_TinkerCAD_Steps,
  Slide_14a_KiCad_Intro, Slide_14b_KiCad_Schematic,
  Slide_15a_PCB_Layout, Slide_15b_PCB_Export,
} from './sections/04-design';

// Section 5: Preparation
import {
  Slide_16a_Gerber_What, Slide_16b_Gerber_Export,
  Slide_17a_GerbView_Open, Slide_17b_GerbView_Export,
  Slide_18a_PDF_to_PNG_Why, Slide_18b_GIMP_Steps,
  Slide_19a_FabModules_Intro, Slide_19b_FabModules_Steps,
  Slide_20a_FlatCAM_Intro, Slide_20b_FlatCAM_Settings,
} from './sections/05-preparation';

// Section 6: Operation
import {
  Slide_21a_OpenBuilds_Intro, Slide_21b_OpenBuilds_CAM,
  Slide_22a_Workholding_Methods, Slide_22b_Workholding_Tips,
  Slide_23a_Bits_VBit, Slide_23b_Bits_Selection,
  Slide_24a_Axes_Zeroing, Slide_24b_Axes_Homing,
  Slide_25a_FullCycle_Steps, Slide_25b_FullCycle_Safety,
} from './sections/06-operation';

// Section 7: Troubleshooting
import {
  Slide_26a_Stop_Causes, Slide_26b_Stop_Solutions,
  Slide_27a_AxisReverse, Slide_27b_SoftLimits,
  Slide_28a_SoftwareErrors, Slide_28b_SoftwareSolutionMap,
  Slide_29a_BitBreak, Slide_29b_DepthVariation,
  Slide_30a_DistanceError, Slide_30b_ChipsAndSolutions,
} from './sections/07-troubleshooting';

// Section 8: Conclusion
import { Slide_31a_Results, Slide_31b_FuturePlan, Slide_Thanks } from './sections/08-conclusion';

import './index.css';

/* ═══════════════════════════════════════
   CONSTANTS
   ═══════════════════════════════════════ */
const TOTAL_SLIDES = 66;

// Section cover/transition slide indices for zoom-in transitions
const SECTION_COVERS = new Set([0, 6, 17, 22, 29, 40, 51, 62]);

// Theme metadata
const THEME_META: { id: Theme; icon: string; label: string; color: string }[] = [
  { id: 'dark', icon: '🌙', label: 'Dark', color: '#6366f1' },
  { id: 'light', icon: '☀️', label: 'Light', color: '#2563eb' },
  { id: 'cyber', icon: '💚', label: 'Cyber', color: '#00ff88' },
  { id: 'academic', icon: '🎓', label: 'Academic', color: '#f59e0b' },
  { id: 'ocean', icon: '🌊', label: 'Ocean', color: '#0ea5e9' },
  { id: 'sunset', icon: '🌅', label: 'Sunset', color: '#f97316' },
  { id: 'rose', icon: '🌹', label: 'Rose', color: '#f43f5e' },
  { id: 'forest', icon: '🌲', label: 'Forest', color: '#10b981' },
  { id: 'midnight', icon: '🔮', label: 'Midnight', color: '#7c3aed' },
  { id: 'mono', icon: '⬜', label: 'Mono', color: '#a1a1aa' },
];

/* ═══════════════════════════════════════
   INNER APP (uses context)
   ═══════════════════════════════════════ */
function PresentationInner() {
  const p = usePresentation();
  const [showThemePicker, setShowThemePicker] = useState(false);

  // Morph-quality transition variants
  const isSectionCover = SECTION_COVERS.has(p.currentSlide);
  const slideVariants = {
    enter: (dir: 'next' | 'prev') => ({
      opacity: 0,
      scale: isSectionCover ? 0.88 : 0.96,
      filter: 'blur(8px)',
      y: dir === 'next' ? 30 : -30,
    }),
    center: {
      opacity: 1,
      scale: 1,
      filter: 'blur(0px)',
      y: 0,
    },
    exit: (dir: 'next' | 'prev') => ({
      opacity: 0,
      scale: dir === 'next' ? 1.04 : 0.96,
      filter: 'blur(8px)',
      y: dir === 'next' ? -30 : 30,
    }),
  };

  const si = p.currentSlide; // shorthand

  const renderSlide = () => {
    switch (si) {
      // === SECTION 1: INTRODUCTION (0-5) ===
      case 0: return <CoverSlide slideIndex={0} />;
      case 1: return <Slide_01_Intro slideIndex={1} />;
      case 2: return <Slide_02_WhyProject slideIndex={2} />;
      case 3: return <Slide_03_Objectives slideIndex={3} />;
      case 4: return <Slide_04_UsesHistory slideIndex={4} />;
      case 5: return <Slide_05_ProsCons slideIndex={5} />;

      // === TRANSITION → MECHANICAL (6) ===
      case 6: return <SectionTransitionSlide sectionNum="القسم الثاني" title="الأجزاء الميكانيكية" desc="الهيكل الإنشائي والمحاور والمغزل والموجهات — العمود الفقري للماكينة" icon="⚙️" />;

      // === SECTION 2: MECHANICAL (7-16) ===
      case 7: return <Slide_06a_Frame_Overview slideIndex={7} />;
      case 8: return <Slide_06b_Frame_Components slideIndex={8} />;
      case 9: return <Slide_07a_Stepper_Principle slideIndex={9} />;
      case 10: return <Slide_07b_Stepper_Specs slideIndex={10} />;
      case 11: return <Slide_08a_Spindle_Overview slideIndex={11} />;
      case 12: return <Slide_08b_Spindle_Setup slideIndex={12} />;
      case 13: return <Slide_09a_Rails_Overview slideIndex={13} />;
      case 14: return <Slide_09b_Rails_Comparison slideIndex={14} />;
      case 15: return <Slide_10a_BallScrew_Overview slideIndex={15} />;
      case 16: return <Slide_10b_BallScrew_Types slideIndex={16} />;

      // === TRANSITION → ELECTRONICS (17) ===
      case 17: return <SectionTransitionSlide sectionNum="القسم الثالث" title="الأجزاء الإلكترونية" desc="لوحة التحكم الرئيسية ومشغلات المحركات ودائرة القدرة وأنظمة الحماية" icon="🔌" />;

      // === SECTION 3: ELECTRONICS (18-21) ===
      case 18: return <Slide_11a_Controller_Overview slideIndex={18} />;
      case 19: return <Slide_11b_Controller_Pins slideIndex={19} />;
      case 20: return <Slide_12a_Power_Drivers slideIndex={20} />;
      case 21: return <Slide_12b_LimitSwitches slideIndex={21} />;

      // === TRANSITION → DESIGN (22) ===
      case 22: return <SectionTransitionSlide sectionNum="القسم الرابع" title="التصميم" desc="من الفكرة إلى المخطط — تصميم الدوائر باستخدام TinkerCAD و KiCad" icon="✏️" />;

      // === SECTION 4: DESIGN (23-28) ===
      case 23: return <Slide_13a_TinkerCAD_Intro slideIndex={23} />;
      case 24: return <Slide_13b_TinkerCAD_Steps slideIndex={24} />;
      case 25: return <Slide_14a_KiCad_Intro slideIndex={25} />;
      case 26: return <Slide_14b_KiCad_Schematic slideIndex={26} />;
      case 27: return <Slide_15a_PCB_Layout slideIndex={27} />;
      case 28: return <Slide_15b_PCB_Export slideIndex={28} />;

      // === TRANSITION → PREPARATION (29) ===
      case 29: return <SectionTransitionSlide sectionNum="القسم الخامس" title="التجهيز" desc="من ملفات Gerber إلى G-Code — سلسلة التحويل الكاملة لتجهيز الماكينة" icon="📄" />;

      // === SECTION 5: PREPARATION (30-39) ===
      case 30: return <Slide_16a_Gerber_What slideIndex={30} />;
      case 31: return <Slide_16b_Gerber_Export slideIndex={31} />;
      case 32: return <Slide_17a_GerbView_Open slideIndex={32} />;
      case 33: return <Slide_17b_GerbView_Export slideIndex={33} />;
      case 34: return <Slide_18a_PDF_to_PNG_Why slideIndex={34} />;
      case 35: return <Slide_18b_GIMP_Steps slideIndex={35} />;
      case 36: return <Slide_19a_FabModules_Intro slideIndex={36} />;
      case 37: return <Slide_19b_FabModules_Steps slideIndex={37} />;
      case 38: return <Slide_20a_FlatCAM_Intro slideIndex={38} />;
      case 39: return <Slide_20b_FlatCAM_Settings slideIndex={39} />;

      // === TRANSITION → OPERATION (40) ===
      case 40: return <SectionTransitionSlide sectionNum="القسم السادس" title="التشغيل" desc="خطوات تشغيل الماكينة من التثبيت وحتى إنتاج أول لوحة PCB" icon="▶️" />;

      // === SECTION 6: OPERATION (41-50) ===
      case 41: return <Slide_21a_OpenBuilds_Intro slideIndex={41} />;
      case 42: return <Slide_21b_OpenBuilds_CAM slideIndex={42} />;
      case 43: return <Slide_22a_Workholding_Methods slideIndex={43} />;
      case 44: return <Slide_22b_Workholding_Tips slideIndex={44} />;
      case 45: return <Slide_23a_Bits_VBit slideIndex={45} />;
      case 46: return <Slide_23b_Bits_Selection slideIndex={46} />;
      case 47: return <Slide_24a_Axes_Zeroing slideIndex={47} />;
      case 48: return <Slide_24b_Axes_Homing slideIndex={48} />;
      case 49: return <Slide_25a_FullCycle_Steps slideIndex={49} />;
      case 50: return <Slide_25b_FullCycle_Safety slideIndex={50} />;

      // === TRANSITION → TROUBLESHOOTING (51) ===
      case 51: return <SectionTransitionSlide sectionNum="القسم السابع" title="الأعطال والحلول" desc="تشخيص المشكلات الشائعة وتقديم الحلول الهندسية المناسبة" icon="⚠️" />;

      // === SECTION 7: TROUBLESHOOTING (52-61) ===
      case 52: return <Slide_26a_Stop_Causes slideIndex={52} />;
      case 53: return <Slide_26b_Stop_Solutions slideIndex={53} />;
      case 54: return <Slide_27a_AxisReverse slideIndex={54} />;
      case 55: return <Slide_27b_SoftLimits slideIndex={55} />;
      case 56: return <Slide_28a_SoftwareErrors slideIndex={56} />;
      case 57: return <Slide_28b_SoftwareSolutionMap slideIndex={57} />;
      case 58: return <Slide_29a_BitBreak slideIndex={58} />;
      case 59: return <Slide_29b_DepthVariation slideIndex={59} />;
      case 60: return <Slide_30a_DistanceError slideIndex={60} />;
      case 61: return <Slide_30b_ChipsAndSolutions slideIndex={61} />;

      // === TRANSITION → CONCLUSION (62) ===
      case 62: return <SectionTransitionSlide sectionNum="القسم الثامن" title="الخاتمة وخطة التطوير" desc="النتائج النهائية وخطة تحويل الماكينة إلى Smart CNC Machine" icon="🏆" />;

      // === SECTION 8: CONCLUSION (63-65) ===
      case 63: return <Slide_31a_Results slideIndex={63} />;
      case 64: return <Slide_31b_FuturePlan slideIndex={64} />;
      case 65: return <Slide_Thanks slideIndex={65} />;

      default: return <CoverSlide slideIndex={0} />;
    }
  };

  const currentThemeMeta = THEME_META.find(m => m.id === p.theme) || THEME_META[0];

  return (
    <div className="relative w-screen h-screen overflow-hidden no-select" style={{ background: 'var(--bg-primary)' }}>
      {/* Progress Bar */}
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${p.progress}%` }} />
      </div>

      {/* Slide Area — Morph transitions */}
      <AnimatePresence mode="wait" custom={p.direction}>
        <motion.div
          key={p.currentSlide}
          custom={p.direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            duration: isSectionCover ? 0.7 : 0.5,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute inset-0"
        >
          {renderSlide()}
        </motion.div>
      </AnimatePresence>

      {/* Fragment counter badge */}
      {p.totalFragments > 0 && (
        <div className="fragment-counter">
          {p.fragmentIndex} / {p.totalFragments}
        </div>
      )}

      {/* Navigation Bar */}
      <div className={`nav-bar ${p.navVisible ? '' : 'hidden'}`}>
        <div className="flex items-center gap-3 flex-1">
          <span className="text-xs font-bold" style={{ color: 'var(--accent)' }}>
            {p.currentSection?.icon} {p.currentSection?.title}
          </span>
          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
            شريحة {p.currentSlide + 1} من {TOTAL_SLIDES}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button onClick={p.prev} className="control-btn" disabled={p.currentSlide === 0}>→</button>
          <span className="text-sm font-bold mx-3" style={{ color: 'var(--text-primary)', minWidth: 40, textAlign: 'center' }}>
            {p.currentSlide + 1}
          </span>
          <button onClick={p.next} className="control-btn" disabled={p.currentSlide === TOTAL_SLIDES - 1}>←</button>
        </div>

        <div className="flex items-center gap-2 flex-1 justify-end">
          <button onClick={() => setShowThemePicker(true)} className="control-btn">
            {currentThemeMeta.icon}
          </button>
          <button onClick={p.toggleFullscreen} className="control-btn">⛶</button>
        </div>
      </div>

      {/* Theme Picker Overlay */}
      {showThemePicker && (
        <div className="theme-picker" onClick={() => setShowThemePicker(false)}>
          <div className="theme-picker-grid" onClick={e => e.stopPropagation()}>
            {THEME_META.map(tm => (
              <button key={tm.id} className={`theme-swatch ${p.theme === tm.id ? 'active' : ''}`}
                style={{ background: `${tm.color}15` }}
                onClick={() => { p.setTheme(tm.id); setShowThemePicker(false); }}>
                <div className="swatch-dot" style={{ background: tm.color }} />
                <span className="swatch-label">{tm.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════
   SECTION TRANSITION SLIDE (inline)
   ═══════════════════════════════════════ */
function SectionTransitionSlide({ sectionNum, title, desc, icon }: { sectionNum: string; title: string; desc: string; icon: string }) {
  return (
    <div className="section-transition-slide">
      <div className="bg-grid" />
      {/* Animated background orbs */}
      <motion.div
        className="absolute w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'var(--accent-glow)', filter: 'blur(120px)', top: '20%', right: '10%' }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-64 h-64 rounded-full pointer-events-none"
        style={{ background: 'var(--accent-glow)', filter: 'blur(80px)', bottom: '15%', left: '15%' }}
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      {/* Geometric lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
        {[...Array(6)].map((_, i) => (
          <motion.div key={i} className="absolute h-px"
            style={{
              background: 'var(--accent)',
              width: `${40 + i * 15}%`,
              top: `${15 + i * 14}%`,
              right: i % 2 === 0 ? '-5%' : 'auto',
              left: i % 2 !== 0 ? '-5%' : 'auto',
              transformOrigin: i % 2 === 0 ? 'right' : 'left',
            }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.2 + i * 0.1 }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center text-center gap-6">
        <motion.div
          className="w-24 h-24 rounded-2xl flex items-center justify-center text-5xl"
          style={{ background: 'var(--bg-glass)', border: '2px solid var(--accent)', backdropFilter: 'blur(12px)' }}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.6, type: 'spring', bounce: 0.4 }}
        >
          {icon}
        </motion.div>

        <motion.span
          className="text-label"
          style={{ letterSpacing: '4px' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {sectionNum}
        </motion.span>

        <motion.h2
          className="text-section-title"
          style={{ color: 'var(--text-primary)' }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          {title}
        </motion.h2>

        <motion.p
          className="text-body"
          style={{ maxWidth: 600 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          {desc}
        </motion.p>

        <motion.div
          className="h-1 rounded-full mt-4"
          style={{ background: 'linear-gradient(90deg, transparent, var(--accent), transparent)' }}
          initial={{ width: 0 }}
          animate={{ width: 200 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════
   APP ROOT
   ═══════════════════════════════════════ */
function App() {
  return (
    <PresentationProvider totalSlideCount={TOTAL_SLIDES}>
      <PresentationInner />
    </PresentationProvider>
  );
}

export default App;
