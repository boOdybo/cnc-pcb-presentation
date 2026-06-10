import { motion } from 'framer-motion';
import { InteractiveImage } from '../../components/InteractiveImage';
import { Disc3, Activity, Gauge } from 'lucide-react';
import SlideLayout from '../../components/SlideLayout';
import { BulletCard } from '../../components/InteractiveComponents';
import { useState } from 'react';

/* ===========================================
   الفرد 08: هدير — المغزل (Spindle)
   شريحتان: ما هو المغزل + مكوناته وإعداداته
   =========================================== */

export function Slide_08a_Spindle_Overview({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout
      slideIndex={slideIndex}
      sectionId="mechanical"
      presenterName="هدير"
      title="المغزل"
      titleAccent="(Spindle Motor)"
      category="الأجزاء الميكانيكية"
      icon={<Disc3 size={24} />}
    >
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<Disc3 size={22} />} title="ما هو المغزل؟" border="gold" delay={0.1}>
            <p className="text-lg leading-relaxed">
              المغزل هو المحرك الدوّار عالي السرعة الذي يثبّت عليه بنط الحفر (Cutting Bit).
              يدور بسرعات تتراوح بين 1,000 و 12,000 RPM لقطع المسارات النحاسية وحفر الثقوب في لوحة PCB.
            </p>
          </BulletCard>

          <BulletCard icon={<Gauge size={22} />} title="لماذا 775 DC Motor؟" border="blue" delay={0.3}>
            <p className="text-lg leading-relaxed">
              اخترنا محرك 775 DC لأنه يوفر عزماً كافياً عند سرعات عالية مع حجم مناسب
              للماكينة المكتبية. يعمل بجهد 12-24V ويمكن التحكم في سرعته عبر PWM.
            </p>
          </BulletCard>

          <motion.div
            className="grid grid-cols-2 gap-4 mt-auto"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            {[
              { label: 'السرعة القصوى', value: '12,000 RPM', icon: '🔄' },
              { label: 'الجهد', value: '12-24V DC', icon: '⚡' },
              { label: 'قطر التشاك', value: 'ER11 (1-7mm)', icon: '🔧' },
              { label: 'التحكم', value: 'PWM — تحكم رقمي', icon: '📊' },
            ].map((spec, i) => (
              <div key={i} className="p-4 rounded-xl text-center"
                style={{ background: 'var(--bg-glass)', border: '1px solid var(--border)' }}>
                <div className="text-2xl mb-2">{spec.icon}</div>
                <div className="text-sm" style={{ color: 'var(--text-muted)' }}>{spec.label}</div>
                <div className="text-lg font-bold font-cairo" style={{ color: 'var(--accent)' }}>{spec.value}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: Image & animation */}
        <div className="flex flex-col gap-4 items-center justify-center">
          <motion.div
            className="img-placeholder flex-1 w-full rounded-2xl min-h-[280px]"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Disc3 size={48} style={{ color: 'var(--accent)' }} />
            <span className="text-lg">صورة المغزل 775 DC</span>
          </motion.div>

          {/* Speed indicator */}
          <motion.div
            className="p-4 rounded-xl w-full text-center"
            style={{ background: 'var(--accent-glow)', border: '1px solid var(--accent)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <div className="flex items-center justify-center gap-4 text-lg" style={{ color: 'var(--text-secondary)' }}>
              <span>PCB Traces: <strong style={{ color: 'var(--accent)' }}>8,000-10,000 RPM</strong></span>
              <span>|</span>
              <span>ثقوب: <strong style={{ color: 'var(--accent)' }}>6,000-8,000 RPM</strong></span>
            </div>
          </motion.div>
        </div>
      </div>
    </SlideLayout>
  );
}

// الشريحة الثانية: مكونات المغزل وخطوات التركيب
export function Slide_08b_Spindle_Setup({ slideIndex }: { slideIndex: number }) {
  const [activeStep, setActiveStep] = useState(0);

  const setupSteps = [
    { title: 'تثبيت الحامل (Clamp)', desc: 'ربط حامل المغزل بحامل المحور Z باستخدام مشبك ألومنيوم بقطر 52mm. يجب ضمان أن المغزل عمودي تماماً على سطح العمل.', emoji: '🔩' },
    { title: 'تركيب التشاك ER11', desc: 'تثبيت التشاك (Collet) في رأس المغزل. حجم ER11 يقبل بنط بقطر 1mm إلى 7mm — كافي لجميع عمليات الحفر والنقش.', emoji: '🔧' },
    { title: 'توصيل الأسلاك', desc: 'توصيل سلكين فقط — موجب وسالب — من لوحة التحكم MKS DLC32. خرج PWM يتحكم في سرعة الدوران.', emoji: '🔌' },
    { title: 'تركيب البنطة واختبار', desc: 'إدخال بنطة الحفر V-Bit في التشاك وشدها بمفتاح. تشغيل تجريبي بسرعة منخفضة للتأكد من عدم وجود اهتزاز.', emoji: '🎯' },
    { title: 'ضبط ارتفاع Z', desc: 'استخدام مفتاح الحد (Probe) أو الضبط اليدوي لتحديد نقطة الصفر على سطح لوحة النحاس — خطوة حرجة للدقة.', emoji: '📏' },
    { title: 'تشغيل فعلي', desc: 'بدء عملية الحفر الأولى بسرعة منخفضة (Feed Rate) مع مراقبة جودة القطع وضبط العمق حسب الحاجة.', emoji: '▶️' },
  ];

  return (
    <SlideLayout
      slideIndex={slideIndex}
      sectionId="mechanical"
      presenterName="هدير"
      title="تركيب وإعداد المغزل"
      titleAccent="— 6 خطوات"
      category="الأجزاء الميكانيكية"
      icon={<Activity size={24} />}
    >
      <div className="flex-1 flex flex-col gap-4">
        {/* Step tabs */}
        <div className="flex gap-2">
          {setupSteps.map((step, i) => (
            <motion.button
              key={i}
              onClick={() => setActiveStep(i)}
              className="flex-1 p-3 rounded-xl text-center transition-all"
              style={{
                background: i === activeStep ? 'var(--accent)' : i < activeStep ? 'var(--success)' + '20' : 'var(--bg-glass)',
                border: `2px solid ${i === activeStep ? 'var(--accent)' : i < activeStep ? 'var(--success)' : 'var(--border)'}`,
                color: i === activeStep ? 'var(--bg-primary)' : 'var(--text-muted)',
              }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              whileHover={{ scale: 1.03 }}
            >
              <div className="text-xl mb-1">{step.emoji}</div>
              <div className="text-xs font-bold">{i + 1}</div>
            </motion.button>
          ))}
        </div>

        {/* Active step detail */}
        <motion.div
          key={activeStep}
          className="flex-1 p-8 rounded-2xl flex gap-8 items-center"
          style={{ background: 'var(--bg-glass)', border: '1px solid var(--border)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-4">
              <span className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                style={{ background: 'var(--accent-glow)' }}>
                {setupSteps[activeStep].emoji}
              </span>
              <div>
                <span className="text-sm font-bold" style={{ color: 'var(--accent)' }}>
                  الخطوة {activeStep + 1} من {setupSteps.length}
                </span>
                <h3 className="text-2xl font-bold font-cairo" style={{ color: 'var(--text-primary)' }}>
                  {setupSteps[activeStep].title}
                </h3>
              </div>
            </div>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {setupSteps[activeStep].desc}
            </p>
          </div>

          <div className="flex-1 min-h-[300px]">
            <InteractiveImage 
              src="/assets/images/الفرد_08_هدير.jpeg" 
              alt="هدير" 
              caption="شرح هدير"
            />
          </div>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
