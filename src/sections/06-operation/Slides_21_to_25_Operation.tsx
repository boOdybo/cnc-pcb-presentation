import { motion } from 'framer-motion';
import { InteractiveImage } from '../../components/InteractiveImage';
import { Play, Monitor, Anchor, Scissors, Move3D, RotateCcw, Layers } from 'lucide-react';
import SlideLayout from '../../components/SlideLayout';
import { BulletCard } from '../../components/InteractiveComponents';
import { useState } from 'react';

/* الفرد 21: ميرنا مكرم — OpenBuilds */
export function Slide_21a_OpenBuilds_Intro({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="operation" presenterName="ميرنا مكرم"
      title="OpenBuilds CONTROL" titleAccent="— تعريف وتثبيت"
      category="التشغيل" icon={<Monitor size={24} />}>
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<Monitor size={22} />} title="ما هو OpenBuilds CONTROL؟" border="gold" delay={0.1}>
            <p className="text-lg leading-relaxed">
              برنامج مفتوح المصدر للتحكم في ماكينات CNC عبر USB.
              يتواصل مع لوحة التحكم (MKS DLC32) ويرسل أوامر G-Code
              سطراً سطراً مع عرض حالة الماكينة في الوقت الفعلي.
            </p>
          </BulletCard>
          <BulletCard icon={<Play size={22} />} title="المميزات الرئيسية" border="blue" delay={0.3}>
            <p className="text-lg leading-relaxed">
              واجهة رسومية سهلة مع جويستيك رقمي لتحريك المحاور يدوياً،
              معاينة ثلاثية الأبعاد لمسار G-Code قبل التنفيذ،
              وأزرار تحكم مباشرة (Start, Pause, Stop, Home).
            </p>
          </BulletCard>
          <motion.div className="grid grid-cols-3 gap-4 mt-auto"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            {[
              { icon: '💻', label: 'النظام', value: 'Windows / Mac / Linux' },
              { icon: '🔌', label: 'الاتصال', value: 'USB Serial' },
              { icon: '🆓', label: 'الترخيص', value: 'مجاني — مفتوح المصدر' },
            ].map((f, i) => (
              <div key={i} className="p-4 rounded-xl text-center"
                style={{ background: 'var(--bg-glass)', border: '1px solid var(--border)' }}>
                <div className="text-2xl mb-2">{f.icon}</div>
                <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{f.label}</div>
                <div className="text-base font-bold" style={{ color: 'var(--accent)' }}>{f.value}</div>
              </div>
            ))}
          </motion.div>
        </div>
          <div className="flex-1 min-h-[300px]">
            <InteractiveImage 
              src="/assets/images/الفرد_21_ميرنا_مكرم.jpeg" 
              alt="ميرنا مكرم" 
              caption="شرح ميرنا مكرم"
            />
          </div>
      </div>
    </SlideLayout>
  );
}

export function Slide_21b_OpenBuilds_CAM({ slideIndex }: { slideIndex: number }) {
  const [step, setStep] = useState(0);
  const steps = [
    { title: 'توصيل الماكينة', desc: 'توصيل كابل USB بين الكمبيوتر ولوحة MKS DLC32. فتح OpenBuilds → اختيار المنفذ التسلسلي (COM Port) → Connect.', emoji: '🔌' },
    { title: 'تحميل ملف G-Code', desc: 'File → Open → اختيار ملف .nc أو .gcode. يعرض البرنامج معاينة مرئية لمسار الحفر باللون الأخضر.', emoji: '📂' },
    { title: 'ضبط نقطة الصفر', desc: 'استخدام الجويستيك لتحريك المغزل فوق زاوية اللوحة. الضغط على Set Zero XY ثم Set Zero Z عند لمس السطح.', emoji: '🎯' },
    { title: 'بدء التشغيل', desc: 'التأكد من تشغيل المغزل → الضغط على Run Job → مراقبة التقدم في شريط الحالة ونسبة الإنجاز.', emoji: '▶️' },
  ];

  return (
    <SlideLayout slideIndex={slideIndex} sectionId="operation" presenterName="ميرنا مكرم"
      title="OpenBuilds" titleAccent="— إعداد CAM والتشغيل"
      category="التشغيل" icon={<Monitor size={24} />}>
      <div className="flex-1 flex flex-col gap-4">
        <div className="flex gap-2">
          {steps.map((s, i) => (
            <motion.button key={i} onClick={() => setStep(i)}
              className="flex-1 p-3 rounded-xl text-center"
              style={{
                background: i === step ? 'var(--accent)' : i < step ? 'var(--success)20' : 'var(--bg-glass)',
                border: `2px solid ${i === step ? 'var(--accent)' : i < step ? 'var(--success)' : 'var(--border)'}`,
                color: i === step ? 'var(--bg-primary)' : 'var(--text-muted)',
              }}
              whileHover={{ scale: 1.03 }}>
              <div className="text-xl mb-1">{s.emoji}</div>
              <div className="text-xs font-bold">{i + 1}</div>
            </motion.button>
          ))}
        </div>
        <motion.div key={step} className="flex-1 p-8 rounded-2xl flex gap-8 items-center"
          style={{ background: 'var(--bg-glass)', border: '1px solid var(--border)' }}
          initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex-1">
            <span className="text-sm font-bold" style={{ color: 'var(--accent)' }}>الخطوة {step + 1}</span>
            <h3 className="text-2xl font-bold font-cairo mt-1 mb-4">{steps[step].title}</h3>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{steps[step].desc}</p>
          </div>
          <div className="flex-1 min-h-[300px]">
            <InteractiveImage 
              src="/assets/images/الفرد_21_ميرنا_مكرم.jpeg" 
              alt="ميرنا مكرم" 
              caption="شرح ميرنا مكرم"
            />
          </div>
        </motion.div>
      </div>
    </SlideLayout>
  );
}

export function Slide_22b_Workholding_Tips({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="operation" presenterName="كيرمينا"
      title="نصائح التثبيت" titleAccent="— تجربتنا العملية"
      category="التشغيل" icon={<Anchor size={24} />}>
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<Anchor size={22} />} title="الطريقة التي اعتمدناها" border="gold" delay={0.1}>
            <p className="text-lg leading-relaxed">
              استخدمنا شريط لاصق مزدوج الوجه (Double-sided tape) عالي الجودة.
              نلصق الشريط على لوحة MDF مسطحة أولاً ثم نضع لوحة النحاس فوقه
              ونضغط بقوة متساوية لضمان التصاق كامل بدون فقاعات هواء.
            </p>
          </BulletCard>
          <motion.div className="flex flex-col gap-3"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            {[
              { icon: '✅', text: 'استخدم لوحة MDF كقاعدة ضحية (Sacrificial Board) لحماية سطح الماكينة', color: 'var(--success)' },
              { icon: '✅', text: 'نظّف سطح النحاس بالكحول قبل اللصق لضمان التصاق قوي', color: 'var(--success)' },
              { icon: '✅', text: 'تأكد من استواء اللوحة بمسح Z-Probe على عدة نقاط', color: 'var(--success)' },
              { icon: '⚠️', text: 'لا تستخدم لاصق ضعيف — اللوحة ستتحرك أثناء الحفر وتُتلف التصميم', color: 'var(--danger)' },
              { icon: '⚠️', text: 'لا تضغط بقوة مفرطة على اللوحة — قد تنحني وتؤثر على عمق الحفر', color: 'var(--danger)' },
            ].map((tip, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-lg text-base"
                style={{ background: 'var(--bg-glass)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}>
                <span style={{ color: tip.color }}>{tip.icon}</span> {tip.text}
              </div>
            ))}
          </motion.div>
        </div>
          <div className="flex-1 min-h-[300px]">
            <InteractiveImage 
              src="/assets/images/الفرد_21_ميرنا_مكرم.jpeg" 
              alt="ميرنا مكرم" 
              caption="شرح ميرنا مكرم"
            />
          </div>
      </div>
    </SlideLayout>
  );
}

/* الفرد 23: شاهندا — أنواع البنط */
export function Slide_23a_Bits_VBit({ slideIndex }: { slideIndex: number }) {
  const [active, setActive] = useState(0);
  const bits = [
    { name: 'V-Bit (بنطة V)', angle: '30° — 60°', use: 'حفر مسارات PCB — الاستخدام الأساسي', desc: 'بنطة مخروطية مدببة تحفر خنادق ضيقة جداً حول المسارات النحاسية. كلما كانت الزاوية أصغر كلما كان القطع أدق وأضيق.', color: 'var(--accent)' },
    { name: 'Flat End Mill', angle: 'قطر 1-3mm', use: 'إزالة مساحات نحاس كبيرة', desc: 'بنطة مسطحة الرأس لإزالة النحاس من المناطق الواسعة حول المسارات. أسرع من V-Bit لكن لا تصلح للتفاصيل الدقيقة.', color: 'var(--accent-secondary)' },
    { name: 'Drill Bit', angle: 'قطر 0.8-1.2mm', use: 'ثقب أماكن المكونات', desc: 'بنطة ثقب مستقيمة لحفر ثقوب المكونات الإلكترونية (Through-hole). كل مكون له مقاس ثقب محدد في ملف Drill.', color: 'var(--success)' },
  ];

  return (
    <SlideLayout slideIndex={slideIndex} sectionId="operation" presenterName="شاهندا"
      title="أنواع بنط الحفر" titleAccent="— اضغط للمقارنة"
      category="التشغيل" icon={<Scissors size={24} />}>
      <div className="flex-1 flex gap-5">
        {bits.map((bit, i) => (
          <motion.div key={i} onClick={() => setActive(i)}
            className="flex-1 rounded-2xl p-6 flex flex-col gap-4 cursor-pointer transition-all"
            style={{
              background: i === active ? bit.color + '10' : 'var(--bg-glass)',
              border: `2px solid ${i === active ? bit.color : 'var(--border)'}`,
            }}
            initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.15 }} whileHover={{ y: -3 }}>
            <h3 className="text-xl font-bold font-cairo" style={{ color: bit.color }}>{bit.name}</h3>
            <div className="text-base" style={{ color: 'var(--text-muted)' }}>
              <strong>المقاس:</strong> {bit.angle}
            </div>
            <div className="text-base" style={{ color: 'var(--text-muted)' }}>
              <strong>الاستخدام:</strong> {bit.use}
            </div>
            <p className="text-base leading-relaxed flex-1" style={{ color: 'var(--text-secondary)' }}>{bit.desc}</p>
          <div className="flex-1 min-h-[300px]">
            <InteractiveImage 
              src="/assets/images/الفرد_21_ميرنا_مكرم.jpeg" 
              alt="ميرنا مكرم" 
              caption="شرح ميرنا مكرم"
            />
          </div>
        </motion.div>
        ))}
      </div>
    </SlideLayout>
  );
}

/* الفرد 24: أميرة مكاوي — تحريك المحاور */
export function Slide_24a_Axes_Zeroing({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="operation" presenterName="أميرة مكاوي"
      title="تحريك المحاور XYZ" titleAccent="— التصفير"
      category="التشغيل" icon={<Move3D size={24} />}>
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<Move3D size={22} />} title="ما هو التصفير (Zero Setting)؟" border="gold" delay={0.1}>
            <p className="text-lg leading-relaxed">
              تحديد نقطة البداية (الأصل) التي سيبدأ منها الحفر.
              المحور X,Y: زاوية اللوحة السفلية اليمنى.
              المحور Z: سطح النحاس العلوي. هذه النقطة هي (0,0,0) في G-Code.
            </p>
          </BulletCard>
          <BulletCard icon={<Move3D size={22} />} title="خطوات التصفير" border="blue" delay={0.3}>
            <p className="text-lg leading-relaxed">
              1. تحريك المغزل فوق زاوية اللوحة بالجويستيك<br />
              2. Set Zero X → Set Zero Y<br />
              3. إنزال المحور Z ببطء حتى لمس البنطة لسطح النحاس<br />
              4. Set Zero Z → الآن نقطة الأصل محددة<br />
              5. رفع Z بمقدار 5mm للأمان
            </p>
          </BulletCard>
        </div>
        <div className="flex flex-col gap-4">
          {/* Animated axis visualization */}
          <motion.div className="p-6 rounded-2xl flex-1"
            style={{ background: 'var(--bg-glass)', border: '1px solid var(--border)' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            <h4 className="text-lg font-bold font-cairo mb-4 text-center" style={{ color: 'var(--accent)' }}>
              نظام الإحداثيات
            </h4>
            <svg viewBox="0 0 300 250" className="w-full">
              <defs>
                <marker id="arrowX" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                  <path d="M0,0 L8,4 L0,8" fill="var(--danger)" />
                </marker>
                <marker id="arrowY" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                  <path d="M0,0 L8,4 L0,8" fill="var(--success)" />
                </marker>
                <marker id="arrowZ" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                  <path d="M0,0 L8,4 L0,8" fill="var(--accent-secondary)" />
                </marker>
              </defs>
              {/* Origin */}
              <circle cx="150" cy="180" r="6" fill="var(--accent)" />
              <text x="140" y="210" fontSize="14" fill="var(--text-muted)">(0,0,0)</text>
              {/* X axis */}
              <line x1="150" y1="180" x2="280" y2="180" stroke="var(--danger)" strokeWidth="3" markerEnd="url(#arrowX)" />
              <text x="260" y="200" fontSize="16" fontWeight="bold" fill="var(--danger)">X</text>
              {/* Y axis */}
              <line x1="150" y1="180" x2="60" y2="120" stroke="var(--success)" strokeWidth="3" markerEnd="url(#arrowY)" />
              <text x="40" y="115" fontSize="16" fontWeight="bold" fill="var(--success)">Y</text>
              {/* Z axis */}
              <line x1="150" y1="180" x2="150" y2="40" stroke="var(--accent-secondary)" strokeWidth="3" markerEnd="url(#arrowZ)" />
              <text x="160" y="45" fontSize="16" fontWeight="bold" fill="var(--accent-secondary)">Z</text>
              {/* PCB board */}
              <rect x="110" y="165" width="140" height="30" rx="3" fill="var(--success)" opacity="0.15" stroke="var(--success)" strokeWidth="1" />
              <text x="170" y="185" fontSize="10" fill="var(--success)" textAnchor="middle">PCB</text>
            </svg>
          </motion.div>
        </div>
      </div>
    </SlideLayout>
  );
}

export function Slide_24b_Axes_Homing({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="operation" presenterName="أميرة مكاوي"
      title="Homing والمعايرة" titleAccent="— ضبط الدقة"
      category="التشغيل" icon={<RotateCcw size={24} />}>
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<RotateCcw size={22} />} title="ما هو Homing؟" border="gold" delay={0.1}>
            <p className="text-lg leading-relaxed">
              عملية تلقائية تُحرّك كل محور ببطء حتى يلمس حساس الحد الخاص به.
              هذا يحدد الموقع الفيزيائي المطلق للماكينة — ضروري عند كل تشغيل
              لضمان أن إحداثيات G-Code تتطابق مع الموقع الفعلي.
            </p>
          </BulletCard>
          <BulletCard icon={<Move3D size={22} />} title="المعايرة (Calibration)" border="blue" delay={0.3}>
            <p className="text-lg leading-relaxed">
              إذا تحرّك المحور 100mm في البرنامج لكن فعلياً تحرّك 98mm فقط — نحتاج معايرة.
              يتم حساب Steps/mm الصحيح: <br />
              <code style={{ color: 'var(--accent)' }}>Steps/mm الجديد = (القيمة الحالية × المسافة المطلوبة) ÷ المسافة الفعلية</code>
            </p>
          </BulletCard>
          <motion.div className="p-4 rounded-xl"
            style={{ background: 'var(--accent-glow)', border: '1px solid var(--accent)' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            <p className="text-base text-center" style={{ color: 'var(--text-secondary)' }}>
              💡 أمر المعايرة في GRBL: <code style={{ color: 'var(--accent)' }}>$100=800</code> (X Steps/mm) | 
              <code style={{ color: 'var(--accent)' }}> $101=800</code> (Y) | 
              <code style={{ color: 'var(--accent)' }}> $102=800</code> (Z)
            </p>
          </motion.div>
        </div>
          <div className="flex-1 min-h-[300px]">
            <InteractiveImage 
              src="/assets/images/الفرد_21_ميرنا_مكرم.jpeg" 
              alt="ميرنا مكرم" 
              caption="شرح ميرنا مكرم"
            />
          </div>
      </div>
    </SlideLayout>
  );
}

/* الفرد 25: ضحى سيد — دورة التشغيل الكاملة */
export function Slide_25a_FullCycle_Steps({ slideIndex }: { slideIndex: number }) {
  const [step, setStep] = useState(0);
  const cycle = [
    { title: 'تجهيز اللوحة', desc: 'تنظيف لوحة النحاس بالكحول → لصقها على سطح العمل بلاصق مزدوج → التأكد من الاستواء.', emoji: '🧹' },
    { title: 'تركيب البنطة', desc: 'إدخال V-Bit في تشاك المغزل → شدها بمفتاح ER11 → التأكد من عدم الاعوجاج.', emoji: '🔧' },
    { title: 'التصفير', desc: 'تحريك المحاور يدوياً → ضبط Zero XY عند زاوية اللوحة → ضبط Zero Z عند سطح النحاس.', emoji: '🎯' },
    { title: 'تحميل G-Code', desc: 'فتح ملف Isolation Routing في OpenBuilds → مراجعة المعاينة → التأكد من الإعدادات.', emoji: '📂' },
    { title: 'بدء الحفر', desc: 'تشغيل المغزل → Run Job → مراقبة أول دقيقة بعناية → التأكد من عمق الحفر مناسب.', emoji: '▶️' },
    { title: 'تغيير البنطة', desc: 'بعد انتهاء المسارات: إيقاف المغزل → تغيير البنطة لـ Drill → إعادة ضبط Z فقط → تشغيل ملف الثقوب.', emoji: '🔄' },
  ];

  return (
    <SlideLayout slideIndex={slideIndex} sectionId="operation" presenterName="ضحى سيد"
      title="دورة التشغيل الكاملة" titleAccent="— من البداية للنهاية"
      category="التشغيل" icon={<Play size={24} />}>
      <div className="flex-1 flex flex-col gap-4">
        <div className="flex gap-2">
          {cycle.map((s, i) => (
            <motion.button key={i} onClick={() => setStep(i)}
              className="flex-1 p-3 rounded-xl text-center"
              style={{
                background: i === step ? 'var(--accent)' : i < step ? 'var(--success)20' : 'var(--bg-glass)',
                border: `2px solid ${i === step ? 'var(--accent)' : i < step ? 'var(--success)' : 'var(--border)'}`,
                color: i === step ? 'var(--bg-primary)' : 'var(--text-muted)',
              }}
              whileHover={{ scale: 1.03 }}>
              <div className="text-xl mb-1">{s.emoji}</div>
              <div className="text-xs font-bold">{i + 1}</div>
            </motion.button>
          ))}
        </div>
        <motion.div key={step} className="flex-1 p-8 rounded-2xl flex gap-8 items-center"
          style={{ background: 'var(--bg-glass)', border: '1px solid var(--border)' }}
          initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex-1">
            <span className="text-sm font-bold" style={{ color: 'var(--accent)' }}>المرحلة {step + 1} من {cycle.length}</span>
            <h3 className="text-2xl font-bold font-cairo mt-1 mb-4">{cycle[step].title}</h3>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{cycle[step].desc}</p>
          </div>
          <div className="flex-1 min-h-[300px]">
            <InteractiveImage 
              src="/assets/images/الفرد_21_ميرنا_مكرم.jpeg" 
              alt="ميرنا مكرم" 
              caption="شرح ميرنا مكرم"
            />
          </div>
        </motion.div>
      </div>
    </SlideLayout>
  );
}

export function Slide_22a_Workholding_Methods({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="operation" presenterName="ندى سعيد" title="Workholding Methods" titleAccent="" category="التشغيل" icon={<Layers size={24} />}>
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<Layers size={22} />} title="Workholding" border="gold">
            <p className="text-lg">تثبيت اللوحة النحاسية.</p>
          </BulletCard>
        </div>
        <div className="flex-1 min-h-[300px]">
          <InteractiveImage src="/assets/images/الفرد_22_ندى_سعيد.jpeg" alt="ندى سعيد" caption="شرح" />
        </div>
      </div>
    </SlideLayout>
  );
}

export function Slide_23b_Bits_Selection({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="operation" presenterName="مريم حسن" title="Bits Selection" titleAccent="" category="التشغيل" icon={<Layers size={24} />}>
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<Layers size={22} />} title="اختيار البنطة" border="blue">
            <p className="text-lg">اختيار البنطة المناسبة لكل عملية.</p>
          </BulletCard>
        </div>
        <div className="flex-1 min-h-[300px]">
          <InteractiveImage src="/assets/images/الفرد_23_مريم_حسن.jpeg" alt="مريم حسن" caption="شرح" />
        </div>
      </div>
    </SlideLayout>
  );
}

export function Slide_25b_FullCycle_Safety({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="operation" presenterName="ضحى حسن" title="Safety" titleAccent="" category="التشغيل" icon={<Layers size={24} />}>
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<Layers size={22} />} title="السلامة" border="green">
            <p className="text-lg">قواعد السلامة أثناء التشغيل.</p>
          </BulletCard>
        </div>
        <div className="flex-1 min-h-[300px]">
          <InteractiveImage src="/assets/images/الفرد_25_ضحى_حسن.jpeg" alt="ضحى حسن" caption="شرح" />
        </div>
      </div>
    </SlideLayout>
  );
}
