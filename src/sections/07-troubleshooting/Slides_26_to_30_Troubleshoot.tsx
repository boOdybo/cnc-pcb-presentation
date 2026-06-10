import { motion } from 'framer-motion';
import { InteractiveImage } from '../../components/InteractiveImage';
import { AlertTriangle, XCircle, RotateCcw, Bug, Wrench, Crosshair, Ruler } from 'lucide-react';
import SlideLayout from '../../components/SlideLayout';
import { BulletCard } from '../../components/InteractiveComponents';
import { useState } from 'react';

/* الفرد 26: علي — توقف الماكينة المفاجئ */
export function Slide_26a_Stop_Causes({ slideIndex }: { slideIndex: number }) {
  const [active, setActive] = useState(0);
  const causes = [
    { name: 'فصل الطاقة', desc: 'عدم استقرار مزود الطاقة أو فصل الكهرباء → الماكينة تتوقف فوراً وتفقد موقعها.', fix: 'استخدام UPS (مزود طاقة احتياطي) ومزود طاقة بقدرة أعلى من الحاجة الفعلية.', icon: '⚡', color: 'var(--danger)' },
    { name: 'سخونة المشغلات', desc: 'مشغلات المحركات TMC2208 تسخن فوق الحد → تنطفئ ذاتياً كحماية (Thermal Shutdown).', fix: 'إضافة مراوح تبريد. تخفيض تيار المحرك إن أمكن. التأكد من تركيب مشتتات حرارة.', icon: '🌡️', color: 'var(--accent)' },
    { name: 'تفعيل حساس الحد', desc: 'المحور يتجاوز حدوده ويلمس حساس Limit Switch → GRBL يرسل Alarm ويوقف كل شيء.', fix: 'إعادة Homing ($H). التحقق من أن G-Code لا يتجاوز مساحة العمل.', icon: '🚦', color: 'var(--accent-secondary)' },
    { name: 'خطأ اتصال USB', desc: 'الكابل يفصل أو الكمبيوتر يدخل وضع السكون → انقطاع الاتصال مع اللوحة.', fix: 'تعطيل وضع السكون. استخدام كابل USB قصير وعالي الجودة. تشغيل من SD Card.', icon: '🔌', color: 'var(--success)' },
  ];

  return (
    <SlideLayout slideIndex={slideIndex} sectionId="troubleshooting" presenterName="علي"
      title="توقف الماكينة المفاجئ" titleAccent="— الأسباب"
      category="الأعطال والحلول" icon={<XCircle size={24} />}>
      <div className="flex-1 flex gap-5">
        {causes.map((c, i) => (
          <motion.div key={i} onClick={() => setActive(i)}
            className="flex-1 rounded-2xl p-5 flex flex-col gap-3 cursor-pointer transition-all"
            style={{
              background: i === active ? c.color + '10' : 'var(--bg-glass)',
              border: `2px solid ${i === active ? c.color : 'var(--border)'}`,
            }}
            initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.12 }} whileHover={{ y: -3 }}>
            <div className="text-3xl text-center">{c.icon}</div>
            <h4 className="text-lg font-bold font-cairo text-center" style={{ color: c.color }}>{c.name}</h4>
            <p className="text-sm flex-1" style={{ color: 'var(--text-muted)' }}>{c.desc}</p>
            <div className="p-3 rounded-lg text-sm"
              style={{ background: c.color + '10', color: c.color, border: `1px solid ${c.color}30` }}>
              <strong>الحل:</strong> {c.fix}
            </div>
          </motion.div>
        ))}
      </div>
    </SlideLayout>
  );
}

export function Slide_26b_Stop_Solutions({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="troubleshooting" presenterName="علي"
      title="توقف الماكينة المفاجئ" titleAccent="— خريطة الحل"
      category="الأعطال والحلول" icon={<XCircle size={24} />}>
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<Wrench size={22} />} title="خطوات التشخيص السريع" border="gold" delay={0.1}>
            <p className="text-lg leading-relaxed">
              1. افحص شاشة OpenBuilds — هل يظهر Alarm أو Error؟<br />
              2. افحص LEDs على لوحة MKS — هل تضيء؟<br />
              3. المس مشغلات TMC2208 — هل ساخنة جداً؟<br />
              4. افحص كابل USB — هل متصل بإحكام؟<br />
              5. افحص مزود الطاقة — هل LED يضيء؟
            </p>
          </BulletCard>
          <motion.div className="p-4 rounded-xl"
            style={{ background: 'var(--accent-glow)', border: '1px solid var(--accent)' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
            <p className="text-base" style={{ color: 'var(--text-secondary)' }}>
              💡 أمر إلغاء Alarm في GRBL: <code style={{ color: 'var(--accent)' }}>$X</code> → ثم
              <code style={{ color: 'var(--accent)' }}> $H</code> لإعادة Homing
            </p>
          </motion.div>
        </div>
        <div className="flex flex-col gap-4">
          <motion.div className="p-5 rounded-2xl flex-1"
            style={{ background: 'var(--bg-glass)', border: '1px solid var(--border)' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            <h4 className="text-lg font-bold font-cairo mb-4" style={{ color: 'var(--accent)' }}>شجرة التشخيص</h4>
            <div className="flex flex-col gap-2 text-base" style={{ color: 'var(--text-secondary)' }}>
              {[
                { q: 'هل LEDs تعمل؟', no: '← مشكلة طاقة', color: 'var(--danger)' },
                { q: 'هل الشاشة تظهر Alarm؟', no: '← أعد Homing ($H)', color: 'var(--accent)' },
                { q: 'هل المشغلات ساخنة؟', no: '← أضف تبريد', color: 'var(--accent)' },
                { q: 'هل USB متصل؟', no: '← غيّر الكابل/المنفذ', color: 'var(--accent-secondary)' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-2 rounded-lg"
                  style={{ background: 'var(--bg-card)' }}>
                  <span className="font-bold">{item.q}</span>
                  <span style={{ color: item.color }}>{item.no}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </SlideLayout>
  );
}

/* الفرد 27: رضوى — انعكاس المحور + تجاوز الحدود */
export function Slide_27a_AxisReverse({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="troubleshooting" presenterName="رضوى"
      title="انعكاس المحور" titleAccent="— التشخيص والحل"
      category="الأعطال والحلول" icon={<RotateCcw size={24} />}>
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<RotateCcw size={22} />} title="ما هو انعكاس المحور؟" border="gold" delay={0.1}>
            <p className="text-lg leading-relaxed">
              عندما تأمر المحور بالتحرك يميناً فيتحرك يساراً — أو للأعلى فيتحرك للأسفل.
              السبب الأشهر: توصيل أسلاك المحرك معكوسة (Phase A و Phase B مبدّلة).
            </p>
          </BulletCard>
          <BulletCard icon={<Wrench size={22} />} title="الحل" border="green" delay={0.3}>
            <p className="text-lg leading-relaxed">
              <strong>حل برمجي:</strong> عكس الاتجاه من إعدادات GRBL:<br />
              <code style={{ color: 'var(--accent)' }}>$3=1</code> (عكس X) | 
              <code style={{ color: 'var(--accent)' }}> $3=2</code> (عكس Y) | 
              <code style={{ color: 'var(--accent)' }}> $3=4</code> (عكس Z)<br /><br />
              <strong>حل فيزيائي:</strong> تبديل أحد أزواج أسلاك المحرك على الموصل.
            </p>
          </BulletCard>
        </div>
          <div className="flex-1 min-h-[300px]">
            <InteractiveImage 
              src="/assets/images/الفرد_26_علي.jpeg" 
              alt="علي" 
              caption="شرح علي"
            />
          </div>
      </div>
    </SlideLayout>
  );
}

export function Slide_27b_SoftLimits({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="troubleshooting" presenterName="رضوى"
      title="تجاوز الحدود" titleAccent="— Soft Limits & Hard Limits"
      category="الأعطال والحلول" icon={<AlertTriangle size={24} />}>
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<AlertTriangle size={22} />} title="Hard Limits vs Soft Limits" border="gold" delay={0.1}>
            <p className="text-lg leading-relaxed">
              <strong>Hard Limits:</strong> حساسات فيزيائية — عند التفعيل الماكينة تتوقف فوراً (Alarm).<br />
              <strong>Soft Limits:</strong> حدود برمجية — GRBL يرفض تنفيذ أي أمر يتجاوز مساحة العمل المحددة.
            </p>
          </BulletCard>
          <motion.div className="flex flex-col gap-3"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            {[
              { cmd: '$20=1', desc: 'تفعيل Soft Limits', color: 'var(--success)' },
              { cmd: '$21=1', desc: 'تفعيل Hard Limits', color: 'var(--accent-secondary)' },
              { cmd: '$130=400', desc: 'مسافة X القصوى (mm)', color: 'var(--accent)' },
              { cmd: '$131=300', desc: 'مسافة Y القصوى (mm)', color: 'var(--accent)' },
              { cmd: '$132=120', desc: 'مسافة Z القصوى (mm)', color: 'var(--accent)' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-3 rounded-lg"
                style={{ background: 'var(--bg-glass)', border: '1px solid var(--border)' }}>
                <code className="font-mono text-base font-bold" style={{ color: item.color }}>{item.cmd}</code>
                <span className="text-base" style={{ color: 'var(--text-secondary)' }}>{item.desc}</span>
              </div>
            ))}
          </motion.div>
        </div>
          <div className="flex-1 min-h-[300px]">
            <InteractiveImage 
              src="/assets/images/الفرد_26_علي.jpeg" 
              alt="علي" 
              caption="شرح علي"
            />
          </div>
      </div>
    </SlideLayout>
  );
}

/* الفرد 28: نانسي — أعطال برمجية */
export function Slide_28a_SoftwareErrors({ slideIndex }: { slideIndex: number }) {
  const [active, setActive] = useState(0);
  const errors = [
    { code: 'Error 1', name: 'G-Code syntax error', desc: 'خطأ في صيغة أمر G-Code. سطر غير مفهوم للمعالج.', fix: 'مراجعة الملف وحذف السطر الخاطئ أو إعادة توليد G-Code.', color: 'var(--danger)' },
    { code: 'Error 2', name: 'Numeric format error', desc: 'رقم خاطئ في أحد الأوامر — مثل قيمة عشرية بنقطتين.', fix: 'فحص الأرقام في G-Code. التأكد من التنسيق العددي الصحيح.', color: 'var(--accent)' },
    { code: 'Alarm 1', name: 'Hard limit triggered', desc: 'محور وصل لحساس الحد الفيزيائي.', fix: 'تنفيذ $X لإلغاء Alarm ثم $H للرجوع Home.', color: 'var(--accent-secondary)' },
    { code: 'Alarm 9', name: 'Homing fail', desc: 'الماكينة لم تجد حساس الحد خلال Homing.', fix: 'فحص توصيل حساسات الحدود. التأكد من عملها.', color: 'var(--success)' },
  ];

  return (
    <SlideLayout slideIndex={slideIndex} sectionId="troubleshooting" presenterName="نانسي"
      title="الأعطال البرمجية" titleAccent="— التعرّف على الأخطاء"
      category="الأعطال والحلول" icon={<Bug size={24} />}>
      <div className="flex-1 flex gap-5">
        {errors.map((err, i) => (
          <motion.div key={i} onClick={() => setActive(i)}
            className="flex-1 rounded-2xl p-5 flex flex-col gap-3 cursor-pointer transition-all"
            style={{
              background: i === active ? err.color + '10' : 'var(--bg-glass)',
              border: `2px solid ${i === active ? err.color : 'var(--border)'}`,
            }}
            initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.12 }} whileHover={{ y: -3 }}>
            <code className="text-lg font-bold font-mono" style={{ color: err.color }}>{err.code}</code>
            <h4 className="text-base font-bold font-cairo" style={{ color: err.color }}>{err.name}</h4>
            <p className="text-sm flex-1" style={{ color: 'var(--text-muted)' }}>{err.desc}</p>
            <div className="p-2 rounded-lg text-sm"
              style={{ background: err.color + '10', color: err.color }}>
              <strong>✓ الحل:</strong> {err.fix}
            </div>
          </motion.div>
        ))}
      </div>
    </SlideLayout>
  );
}

export function Slide_28b_SoftwareSolutionMap({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="troubleshooting" presenterName="نانسي"
      title="الأعطال البرمجية" titleAccent="— خريطة الحل الشاملة"
      category="الأعطال والحلول" icon={<Bug size={24} />}>
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<Bug size={22} />} title="أوامر GRBL التشخيصية" border="gold" delay={0.1}>
            <p className="text-lg leading-relaxed">
              <code style={{ color: 'var(--accent)' }}>$$</code> — عرض جميع الإعدادات<br />
              <code style={{ color: 'var(--accent)' }}>$#</code> — عرض إحداثيات العمل الحالية<br />
              <code style={{ color: 'var(--accent)' }}>$G</code> — عرض حالة Parser<br />
              <code style={{ color: 'var(--accent)' }}>$I</code> — معلومات النسخة<br />
              <code style={{ color: 'var(--accent)' }}>$N</code> — أوامر بدء التشغيل
            </p>
          </BulletCard>
          <BulletCard icon={<Wrench size={22} />} title="خطوات استعادة الماكينة" border="blue" delay={0.3}>
            <p className="text-lg leading-relaxed">
              1. <code style={{ color: 'var(--accent)' }}>$X</code> — إلغاء حالة Alarm<br />
              2. <code style={{ color: 'var(--accent)' }}>$H</code> — إعادة Homing<br />
              3. إعادة ضبط نقطة الصفر<br />
              4. تشغيل ملف G-Code من البداية أو من نقطة التوقف
            </p>
          </BulletCard>
        </div>
          <div className="flex-1 min-h-[300px]">
            <InteractiveImage 
              src="/assets/images/الفرد_26_علي.jpeg" 
              alt="علي" 
              caption="شرح علي"
            />
          </div>
      </div>
    </SlideLayout>
  );
}

/* الفرد 29: شيماء — كسر البنطة واختلاف العمق */
export function Slide_29a_BitBreak({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="troubleshooting" presenterName="شيماء"
      title="كسر البنطة" titleAccent="— الأسباب والوقاية"
      category="الأعطال والحلول" icon={<AlertTriangle size={24} />}>
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <motion.div className="flex flex-col gap-3"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
            {[
              { cause: 'عمق حفر كبير جداً', fix: 'تقليل Cut Depth إلى 0.1mm أو أقل', icon: '📏' },
              { cause: 'سرعة تغذية عالية جداً', fix: 'تقليل Feed Rate — ابدأ بـ 60 mm/min', icon: '⏩' },
              { cause: 'سرعة مغزل منخفضة', fix: 'رفع RPM — V-Bit يحتاج 8,000+ RPM', icon: '🔄' },
              { cause: 'اللوحة غير مثبتة جيداً', fix: 'إعادة لصق اللوحة والتأكد من الاستواء', icon: '📌' },
              { cause: 'بنطة بليدة أو متآكلة', fix: 'استبدال البنطة ببنطة حادة جديدة', icon: '🔪' },
              { cause: 'اصطدام بمشبك التثبيت', fix: 'التأكد من أن G-Code لا يمر فوق المشابك', icon: '💥' },
            ].map((item, i) => (
              <motion.div key={i} className="flex items-center gap-4 p-3 rounded-lg"
                style={{ background: 'var(--bg-glass)', border: '1px solid var(--border)' }}
                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.08 }}>
                <span className="text-xl">{item.icon}</span>
                <div className="flex-1">
                  <span className="text-base font-bold" style={{ color: 'var(--danger)' }}>{item.cause}</span>
                  <span className="text-base mx-2" style={{ color: 'var(--text-muted)' }}>→</span>
                  <span className="text-base" style={{ color: 'var(--success)' }}>{item.fix}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
          <div className="flex-1 min-h-[300px]">
            <InteractiveImage 
              src="/assets/images/الفرد_26_علي.jpeg" 
              alt="علي" 
              caption="شرح علي"
            />
          </div>
      </div>
    </SlideLayout>
  );
}

export function Slide_29b_DepthVariation({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="troubleshooting" presenterName="شيماء"
      title="اختلاف العمق" titleAccent="— Auto-Leveling"
      category="الأعطال والحلول" icon={<Ruler size={24} />}>
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<Ruler size={22} />} title="المشكلة: سطح غير مستوي" border="gold" delay={0.1}>
            <p className="text-lg leading-relaxed">
              لوحة PCB ليست مسطحة تماماً — انحناء بسيط 0.1mm يعني أن البنطة تحفر
              عميقاً في بعض المناطق ولا تلمس في مناطق أخرى. النتيجة: مسارات مقطوعة.
            </p>
          </BulletCard>
          <BulletCard icon={<Crosshair size={22} />} title="الحل: Auto-Leveling" border="green" delay={0.3}>
            <p className="text-lg leading-relaxed">
              مسح سطح اللوحة بالـ Z-Probe على شبكة نقاط (مثلاً 5×5).
              البرنامج يبني خريطة ارتفاع ثلاثية الأبعاد ويعدّل عمق الحفر في كل نقطة
              تلقائياً — النتيجة: عمق ثابت في كل مكان رغم عدم الاستواء.
            </p>
          </BulletCard>
          <motion.div className="p-4 rounded-xl"
            style={{ background: 'var(--accent-glow)', border: '1px solid var(--accent)' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            <p className="text-base text-center" style={{ color: 'var(--text-secondary)' }}>
              💡 OpenBuilds CONTROL يدعم Auto-Leveling — يمسح اللوحة ويعدّل G-Code تلقائياً
            </p>
          </motion.div>
        </div>
          <div className="flex-1 min-h-[300px]">
            <InteractiveImage 
              src="/assets/images/الفرد_26_علي.jpeg" 
              alt="علي" 
              caption="شرح علي"
            />
          </div>
      </div>
    </SlideLayout>
  );
}

/* الفرد 30: أحمد أشرف — خطأ المسافة والرايش */
export function Slide_30a_DistanceError({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="troubleshooting" presenterName="أحمد أشرف"
      title="خطأ المسافة" titleAccent="— التشخيص"
      category="الأعطال والحلول" icon={<Crosshair size={24} />}>
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<Crosshair size={22} />} title="الماكينة لا تتحرك المسافة المطلوبة" border="gold" delay={0.1}>
            <p className="text-lg leading-relaxed">
              عند إرسال أمر G1 X100 (تحرك 100mm) لكن الماكينة تتحرك 95mm أو 105mm فقط.
              هذا يعني أن قيمة Steps/mm غير مضبوطة — الماكينة تعتقد أنها تحركت المسافة الصحيحة
              لكن فعلياً لا.
            </p>
          </BulletCard>
          <BulletCard icon={<Wrench size={22} />} title="الحل: إعادة معايرة XYZ" border="green" delay={0.3}>
            <p className="text-lg leading-relaxed">
              1. أرسل أمر G1 X100 وقِس المسافة الفعلية بمسطرة دقيقة<br />
              2. احسب: <code style={{ color: 'var(--accent)' }}>Steps الجديد = (الحالي × 100) ÷ المسافة الفعلية</code><br />
              3. حدّث الإعداد: <code style={{ color: 'var(--accent)' }}>$100=القيمة الجديدة</code><br />
              4. كرر لكل محور ($100, $101, $102)
            </p>
          </BulletCard>
        </div>
          <div className="flex-1 min-h-[300px]">
            <InteractiveImage 
              src="/assets/images/الفرد_26_علي.jpeg" 
              alt="علي" 
              caption="شرح علي"
            />
          </div>
      </div>
    </SlideLayout>
  );
}

export function Slide_30b_ChipsAndSolutions({ slideIndex }: { slideIndex: number }) {
  const [active, setActive] = useState(0);
  const issues = [
    { name: 'ظهور رايش أثناء الحفر', causes: ['بنطة غير حادة (بليدة)', 'سرعة تغذية سريعة جداً أو بطيئة جداً', 'اهتزاز اللوحة أو الماكينة'], solutions: ['استبدال البنطة ببنطة حادة', 'ضبط سرعة التغذية (100-200 mm/min)', 'تثبيت اللوحة بإحكام أكثر'], color: 'var(--accent)' },
    { name: 'عدم عمل الماكينة بالكامل', causes: ['مزود الطاقة مفصول أو تالف', 'كابل USB غير متصل', 'اللوحة في وضع Alarm'], solutions: ['فحص توصيل الطاقة والكابلات', 'تجربة منفذ USB مختلف', 'إرسال $X ثم $H من الطرفية'], color: 'var(--danger)' },
    { name: 'تخطي خطوات المحرك', causes: ['تيار المشغل منخفض جداً', 'سرعة حركة عالية جداً', 'احتكاك ميكانيكي في السكك'], solutions: ['زيادة تيار TMC2208 (Vref)', 'تقليل Max Rate ($110-$112)', 'تشحيم السكك والعجلات'], color: 'var(--accent-secondary)' },
  ];

  return (
    <SlideLayout slideIndex={slideIndex} sectionId="troubleshooting" presenterName="أحمد أشرف"
      title="مشاكل شائعة" titleAccent="— المعايرة والحلول"
      category="الأعطال والحلول" icon={<Wrench size={24} />}>
      <div className="flex-1 flex gap-6">
        <div className="flex flex-col gap-3 w-56">
          {issues.map((iss, i) => (
            <motion.button key={i} onClick={() => setActive(i)}
              className="p-4 rounded-xl text-right transition-all"
              style={{
                background: i === active ? iss.color + '15' : 'var(--bg-glass)',
                border: `2px solid ${i === active ? iss.color : 'var(--border)'}`,
              }}
              initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.1 }} whileHover={{ scale: 1.02 }}>
              <span className="text-sm font-bold" style={{ color: i === active ? iss.color : 'var(--text-primary)' }}>
                {iss.name}
              </span>
            </motion.button>
          ))}
        </div>
        <motion.div key={active} className="flex-1 rounded-2xl p-8 flex flex-col gap-5"
          style={{ background: issues[active].color + '08', border: `1px solid ${issues[active].color}30` }}
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h3 className="text-xl font-bold font-cairo" style={{ color: issues[active].color }}>{issues[active].name}</h3>
          <div>
            <h5 className="text-base font-bold mb-2" style={{ color: 'var(--danger)' }}>الأسباب:</h5>
            {issues[active].causes.map((c, j) => (
              <div key={j} className="flex items-center gap-2 text-base mb-1" style={{ color: 'var(--text-secondary)' }}>
                <span style={{ color: 'var(--danger)' }}>✗</span> {c}
              </div>
            ))}
          </div>
          <div>
            <h5 className="text-base font-bold mb-2" style={{ color: 'var(--success)' }}>الحلول:</h5>
            {issues[active].solutions.map((s, j) => (
              <div key={j} className="flex items-center gap-2 text-base mb-1" style={{ color: 'var(--text-secondary)' }}>
                <span style={{ color: 'var(--success)' }}>✓</span> {s}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
