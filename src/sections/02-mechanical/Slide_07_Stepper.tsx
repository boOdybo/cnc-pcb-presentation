import { motion } from 'framer-motion';
import { RotateCw, Settings } from 'lucide-react';
import SlideLayout from '../../components/SlideLayout';
import { useState } from 'react';
import { InteractiveImage } from '../../components/InteractiveImage';

/* ===========================================
   الفرد 07: أمل سامي — المحرك الخطوي (Stepper Motor)
   شريحتان: مبدأ العمل + المواصفات والمقارنة
   =========================================== */

export function Slide_07a_Stepper_Principle({ slideIndex }: { slideIndex: number }) {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    { title: 'إرسال نبضة كهربية', desc: 'لوحة التحكم ترسل نبضة رقمية (Pulse) إلى مشغّل المحرك (Driver). كل نبضة تمثل أمر تحريك بمقدار زاوية محددة.', icon: '⚡' },
    { title: 'تنشيط ملفات المحرك', desc: 'المشغّل يحوّل النبضة إلى تيار كهربي ينشّط زوج معين من الملفات (Coils) داخل المحرك بترتيب دقيق.', icon: '🔌' },
    { title: 'الدوران بخطوة واحدة', desc: 'المجال المغناطيسي الناتج يجذب الدوّار (Rotor) ذو الأسنان المعدنية فيدور بزاوية 1.8° — أي خطوة واحدة.', icon: '🔄' },
    { title: 'تكرار لحركة مستمرة', desc: 'بتكرار النبضات بسرعة عالية (آلاف النبضات/ثانية)، تتحول الخطوات المنفصلة إلى حركة دورانية سلسة ومتحكم بها.', icon: '🎯' },
  ];

  return (
    <SlideLayout
      slideIndex={slideIndex}
      sectionId="mechanical"
      presenterName="أمل سامي"
      title="المحرك الخطوي"
      titleAccent="— مبدأ العمل"
      category="الأجزاء الميكانيكية"
      icon={<RotateCw size={24} />}
    >
      <div className="layout-2col flex-1">
        {/* Left: How it works */}
        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-bold font-cairo" style={{ color: 'var(--accent)' }}>
            كيف يعمل المحرك الخطوي؟
          </h3>

          <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            المحرك الخطوي (Stepper Motor) يحوّل النبضات الكهربية إلى حركة دورانية دقيقة.
            كل نبضة = خطوة واحدة = 1.8° — أي 200 خطوة لدورة كاملة (360°).
          </p>

          {/* Step visualization */}
          <div className="flex gap-2">
            {steps.map((step, i) => (
              <motion.button
                key={i}
                onClick={() => setActiveStep(i)}
                className="flex-1 p-3 rounded-xl text-center"
                style={{
                  background: i === activeStep ? 'var(--accent-glow)' : 'var(--bg-glass)',
                  border: `2px solid ${i === activeStep ? 'var(--accent)' : 'var(--border)'}`,
                  color: i === activeStep ? 'var(--accent)' : 'var(--text-muted)',
                }}
                whileHover={{ scale: 1.03 }}
              >
                <div className="text-2xl mb-1">{step.icon}</div>
                <div className="text-xs font-bold">الخطوة {i + 1}</div>
              </motion.button>
            ))}
          </div>

          <motion.div
            key={activeStep}
            className="p-5 rounded-xl flex-1"
            style={{ background: 'var(--bg-glass)', border: '1px solid var(--border)' }}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h4 className="text-lg font-bold font-cairo mb-3" style={{ color: 'var(--accent)' }}>
              {steps[activeStep].title}
            </h4>
            <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {steps[activeStep].desc}
            </p>
          </motion.div>
        </div>

        {/* Right: Real Image for Stepper Motor */}
        <div className="flex flex-col gap-4 h-full">
          <InteractiveImage 
            src="/assets/images/الفرد_07_أمل_سامي.png" 
            alt="المحرك الخطوي - أمل سامي" 
            caption="توضيح تركيب المحرك الخطوي"
          />

          {/* Key number */}
          <motion.div
            className="text-center p-4 rounded-xl w-full"
            style={{ background: 'var(--bg-glass)', border: '1px solid var(--border)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="text-4xl font-black font-cairo" style={{ color: 'var(--accent)' }}>
              1.8°
            </div>
            <div className="text-base mt-1" style={{ color: 'var(--text-muted)' }}>
              لكل خطوة — 200 خطوة = دورة كاملة
            </div>
          </motion.div>
        </div>
      </div>
    </SlideLayout>
  );
}

// الشريحة الثانية: المواصفات ولماذا NEMA 17
export function Slide_07b_Stepper_Specs({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout
      slideIndex={slideIndex}
      sectionId="mechanical"
      presenterName="أمل سامي"
      title="لماذا NEMA 17"
      titleAccent="؟ — المقارنة والاختيار"
      category="الأجزاء الميكانيكية"
      icon={<Settings size={24} />}
    >
      <div className="flex-1 flex flex-col gap-5">
        {/* Comparison table */}
        <div className="grid grid-cols-3 gap-5 flex-1">
          {[
            {
              name: 'NEMA 14',
              size: '35×35mm',
              torque: '0.1-0.2 N·m',
              use: 'طابعات 3D صغيرة',
              verdict: 'عزم غير كافي لحفر النحاس',
              color: '#E74C3C',
              selected: false,
            },
            {
              name: 'NEMA 17',
              size: '42×42mm',
              torque: '0.4-0.5 N·m',
              use: 'CNC مكتبية — الخيار الأمثل',
              verdict: 'توازن مثالي بين العزم والحجم والتكلفة',
              color: 'var(--accent)',
              selected: true,
            },
            {
              name: 'NEMA 23',
              size: '57×57mm',
              torque: '0.9-1.9 N·m',
              use: 'CNC صناعية كبيرة',
              verdict: 'أكبر وأغلى مما نحتاج — وزن زائد',
              color: '#3498DB',
              selected: false,
            },
          ].map((motor, i) => (
            <motion.div
              key={i}
              className="rounded-2xl p-6 flex flex-col gap-4 relative overflow-hidden"
              style={{
                background: motor.selected ? motor.color + '12' : 'var(--bg-glass)',
                border: `2px solid ${motor.selected ? motor.color : 'var(--border)'}`,
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.15 }}
              whileHover={{ y: -4 }}
            >
              {motor.selected && (
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-sm font-bold"
                  style={{ background: motor.color, color: 'var(--bg-primary)' }}>
                  ✓ اختيارنا
                </div>
              )}

              <h3 className="text-2xl font-black font-cairo" style={{ color: motor.color }}>
                {motor.name}
              </h3>

              <div className="flex flex-col gap-3 flex-1">
                {[
                  { label: 'الحجم', value: motor.size },
                  { label: 'العزم', value: motor.torque },
                  { label: 'الاستخدام', value: motor.use },
                ].map((spec, j) => (
                  <div key={j} className="flex justify-between items-center text-base"
                    style={{ color: 'var(--text-secondary)' }}>
                    <span className="font-semibold">{spec.label}</span>
                    <span style={{ color: 'var(--text-primary)' }}>{spec.value}</span>
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-xl text-base text-center font-semibold"
                style={{
                  background: motor.selected ? motor.color + '20' : 'var(--bg-card)',
                  color: motor.selected ? motor.color : 'var(--text-muted)',
                }}>
                {motor.verdict}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom: Key specs of chosen motor */}
        <motion.div
          className="p-5 rounded-xl flex items-center gap-8"
          style={{ background: 'var(--accent-glow)', border: '1px solid var(--accent)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <RotateCw size={32} style={{ color: 'var(--accent)' }} />
          <div className="flex-1">
            <h4 className="text-lg font-bold font-cairo" style={{ color: 'var(--accent)' }}>
              NEMA 17 — المواصفات المختارة
            </h4>
            <div className="flex gap-8 mt-2 text-base" style={{ color: 'var(--text-secondary)' }}>
              <span>⚡ جهد: 12V</span>
              <span>🔌 تيار: 1.5A/فاز</span>
              <span>🔄 خطوة: 1.8°</span>
              <span>📏 عدد: 3 محركات (X, Y, Z)</span>
            </div>
          </div>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
