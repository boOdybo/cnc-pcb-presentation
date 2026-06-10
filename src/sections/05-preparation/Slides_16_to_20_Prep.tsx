import { motion } from 'framer-motion';
import { InteractiveImage } from '../../components/InteractiveImage';
import { FileCode, FileText, Image, Code, Layers } from 'lucide-react';
import SlideLayout from '../../components/SlideLayout';
import { BulletCard } from '../../components/InteractiveComponents';
import { useState } from 'react';

/* ===========================================
   الفرد 16: رحمة عرفة — ملفات Gerber
   =========================================== */
export function Slide_16a_Gerber_What({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="preparation" presenterName="رحمة عرفة"
      title="ملفات Gerber" titleAccent="— ما هي ولماذا؟"
      category="التجهيز" icon={<FileCode size={24} />}>
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<FileCode size={22} />} title="ما هي ملفات Gerber؟" border="gold" delay={0.1}>
            <p className="text-lg leading-relaxed">
              الصيغة الصناعية القياسية لوصف تصميم لوحات PCB. كل طبقة من اللوحة
              (نحاس، ثقوب، قناع لحام، حواف) تُمثّل بملف Gerber منفصل.
              تتكون من أوامر رسم (خطوط، أقواس، مساحات) بإحداثيات دقيقة.
            </p>
          </BulletCard>
          <BulletCard icon={<Layers size={22} />} title="لماذا نحتاجها؟" border="blue" delay={0.3}>
            <p className="text-lg leading-relaxed">
              ملفات Gerber هي الجسر بين برنامج التصميم وماكينة الحفر.
              بدونها، لا يمكن تحويل التصميم الرقمي إلى مسارات حفر فعلية.
              كل مصنع PCB في العالم يقبل صيغة Gerber كمعيار موحد.
            </p>
          </BulletCard>
          <motion.div className="grid grid-cols-4 gap-3 mt-auto"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            {[
              { ext: '.gtl', label: 'الطبقة العليا', color: 'var(--accent)' },
              { ext: '.gbl', label: 'الطبقة السفلية', color: 'var(--accent-secondary)' },
              { ext: '.drl', label: 'ملف الثقوب', color: 'var(--success)' },
              { ext: '.gm1', label: 'حدود اللوحة', color: 'var(--danger)' },
            ].map((f, i) => (
              <div key={i} className="p-3 rounded-xl text-center"
                style={{ background: 'var(--bg-glass)', border: `1px solid ${f.color}40` }}>
                <code className="text-lg font-bold font-mono" style={{ color: f.color }}>{f.ext}</code>
                <div className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{f.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex-1 min-h-[300px]">
            <InteractiveImage 
              src="/assets/images/الفرد_16_رحمة_عرفة.jpeg" 
              alt="رحمة عرفة" 
              caption="شرح رحمة عرفة"
            />
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}

export function Slide_16b_Gerber_Export({ slideIndex }: { slideIndex: number }) {
  const [step, setStep] = useState(0);
  const steps = [
    { title: 'فتح مشروع KiCad', desc: 'فتح ملف المشروع (.kicad_pro) → الانتقال إلى PCB Editor الذي يحتوي على التصميم النهائي.', emoji: '📂' },
    { title: 'اختيار Fabrication Outputs', desc: 'من القائمة File → Fabrication Outputs → Gerbers (.gbr). اختيار المجلد لحفظ الملفات.', emoji: '📤' },
    { title: 'تحديد الطبقات', desc: 'تحديد الطبقات المطلوبة: F.Cu (نحاس أمامي)، Edge.Cuts (الحواف)، وأي طبقات إضافية.', emoji: '📋' },
    { title: 'ضبط الإعدادات', desc: 'تنسيق: Gerber X2. الدقة: 4.6 (أعلى دقة). Coordinate format: Absolute. ثم Plot.', emoji: '⚙️' },
    { title: 'تصدير ملف الثقوب', desc: 'File → Fabrication Outputs → Drill Files. تصدير بصيغة Excellon مع وحدات mm.', emoji: '🔵' },
  ];

  return (
    <SlideLayout slideIndex={slideIndex} sectionId="preparation" presenterName="رحمة عرفة"
      title="استخراج ملفات Gerber" titleAccent="من KiCad"
      category="التجهيز" icon={<FileCode size={24} />}>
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
            <span className="text-sm font-bold" style={{ color: 'var(--accent)' }}>الخطوة {step + 1} من {steps.length}</span>
            <h3 className="text-2xl font-bold font-cairo mt-1 mb-4">{steps[step].title}</h3>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{steps[step].desc}</p>
          </div>
          <div className="flex-1 min-h-[300px]">
            <InteractiveImage 
              src="/assets/images/الفرد_16_رحمة_عرفة.jpeg" 
              alt="رحمة عرفة" 
              caption="شرح رحمة عرفة"
            />
          </div>
        </motion.div>
      </div>
    </SlideLayout>
  );
}

export function Slide_17b_GerbView_Export({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="preparation" presenterName="إسلام"
      title="التصدير إلى PDF" titleAccent="من GerbView"
      category="التجهيز" icon={<FileText size={24} />}>
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<FileText size={22} />} title="لماذا نصدّر PDF؟" border="gold" delay={0.1}>
            <p className="text-lg leading-relaxed">
              تحويل ملف Gerber إلى PDF خطوة وسيطة ضرورية. ملف PDF يحافظ على الأبعاد الحقيقية
              ويمكن تحويله لاحقاً إلى صورة PNG عالية الدقة لبرنامج توليد G-Code.
            </p>
          </BulletCard>
          <BulletCard icon={<FileCode size={22} />} title="خطوات التصدير" border="blue" delay={0.3}>
            <p className="text-lg leading-relaxed">
              1. في GerbView اختر File → Print أو Export<br />
              2. اختر الطابعة الافتراضية PDF<br />
              3. تأكد من Scale = 1:1 (الحجم الفعلي)<br />
              4. اختر Black & White لوضوح المسارات<br />
              5. احفظ الملف بصيغة .pdf
            </p>
          </BulletCard>
          <motion.div className="p-4 rounded-xl"
            style={{ background: 'var(--danger)10', border: '1px solid var(--danger)30' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            <p className="text-base font-semibold" style={{ color: 'var(--danger)' }}>
              ⚠️ مهم: Scale يجب أن تكون 1:1 تماماً — أي تغيير في المقياس سيجعل اللوحة بحجم خاطئ
            </p>
          </motion.div>
        </div>
          <div className="flex-1 min-h-[300px]">
            <InteractiveImage 
              src="/assets/images/الفرد_16_رحمة_عرفة.jpeg" 
              alt="رحمة عرفة" 
              caption="شرح رحمة عرفة"
            />
          </div>
        </div>
    </SlideLayout>
  );
}

/* الفرد 18: ناهد — PDF → PNG */
export function Slide_18a_PDF_to_PNG_Why({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="preparation" presenterName="ناهد"
      title="تحويل PDF إلى PNG" titleAccent="— لماذا وكيف؟"
      category="التجهيز" icon={<Image size={24} />}>
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<Image size={22} />} title="لماذا نحتاج PNG؟" border="gold" delay={0.1}>
            <p className="text-lg leading-relaxed">
              برنامج Fab Modules الذي يولّد G-Code لا يقبل PDF مباشرة.
              يحتاج صورة نقطية (Raster) بصيغة PNG عالية الدقة. الأبيض يمثل النحاس الباقي
              والأسود يمثل المنطقة التي سيتم حفرها (أو العكس حسب الإعداد).
            </p>
          </BulletCard>
          <BulletCard icon={<FileText size={22} />} title="المتطلبات الفنية" border="blue" delay={0.3}>
            <p className="text-lg leading-relaxed">
              الدقة: 1000 DPI على الأقل (نستخدم 1200 DPI) لضمان وضوح المسارات الدقيقة.
              اللون: أبيض وأسود فقط (1-bit) — بدون تدرجات رمادية.
              الخلفية: بيضاء. المسارات: سوداء.
            </p>
          </BulletCard>
          <motion.div className="p-4 rounded-xl"
            style={{ background: 'var(--accent-glow)', border: '1px solid var(--accent)' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            <div className="flex items-center gap-3 justify-center text-base" style={{ color: 'var(--text-secondary)' }}>
              <span className="px-3 py-2 rounded-lg" style={{ background: 'var(--bg-card)' }}>Gerber</span>
              <span style={{ color: 'var(--accent)' }}>→</span>
              <span className="px-3 py-2 rounded-lg" style={{ background: 'var(--bg-card)' }}>PDF</span>
              <span style={{ color: 'var(--accent)' }}>→</span>
              <span className="px-3 py-2 rounded-lg font-bold" style={{ background: 'var(--accent)', color: 'var(--bg-primary)' }}>PNG</span>
              <span style={{ color: 'var(--accent)' }}>→</span>
              <span className="px-3 py-2 rounded-lg" style={{ background: 'var(--bg-card)' }}>G-Code</span>
            </div>
          </motion.div>
        </div>
          <div className="flex-1 min-h-[300px]">
            <InteractiveImage 
              src="/assets/images/الفرد_18_ناهد.jpeg" 
              alt="ناهد" 
              caption="شرح ناهد"
            />
          </div>
        </div>
    </SlideLayout>
  );
}

export function Slide_18b_GIMP_Steps({ slideIndex }: { slideIndex: number }) {
  const [step, setStep] = useState(0);
  const steps = [
    { title: 'فتح PDF في GIMP', desc: 'File → Open → اختيار ملف PDF. في نافذة Import: Resolution = 1200 DPI. Anti-aliasing: OFF.', emoji: '📂' },
    { title: 'تحويل إلى أبيض/أسود', desc: 'Image → Mode → Grayscale أولاً. ثم Colors → Threshold → ضبط القيمة لفصل المسارات بوضوح.', emoji: '⬛' },
    { title: 'عكس الألوان (إن لزم)', desc: 'Colors → Invert. حسب متطلبات Fab Modules — أحياناً نحتاج المسارات بيضاء على خلفية سوداء.', emoji: '🔄' },
    { title: 'تصدير PNG', desc: 'File → Export As → PNG. التأكد من الدقة 1200 DPI وأن لا ضغط يُفقد التفاصيل.', emoji: '💾' },
  ];

  return (
    <SlideLayout slideIndex={slideIndex} sectionId="preparation" presenterName="ناهد"
      title="GIMP" titleAccent="— خطوات التحويل"
      category="التجهيز" icon={<Image size={24} />}>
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
              src="/assets/images/الفرد_16_رحمة_عرفة.jpeg" 
              alt="رحمة عرفة" 
              caption="شرح رحمة عرفة"
            />
          </div>
        </motion.div>
      </div>
    </SlideLayout>
  );
}

export function Slide_19b_FabModules_Steps({ slideIndex }: { slideIndex: number }) {
  const [step, setStep] = useState(0);
  const steps = [
    { title: 'فتح Fab Modules', desc: 'تشغيل البرنامج عبر المتصفح (localhost). اختيار Input: image (.png) و Output: G-Code (.nc).', emoji: '🌐' },
    { title: 'تحميل صورة PNG', desc: 'رفع صورة PCB المحوّلة. يعرض البرنامج معاينة فورية للصورة مع الأبعاد الفعلية.', emoji: '📤' },
    { title: 'ضبط الإعدادات', desc: 'Tool Diameter: 0.1mm (V-Bit). Cut Depth: 0.1mm. Overlap: 50%. Speed: 100mm/min. هذه القيم حرجة للجودة.', emoji: '⚙️' },
    { title: 'توليد المسار', desc: 'الضغط على Calculate — البرنامج يحسب مسار الحفر الكامل. المعاينة تظهر خطوط المسار باللون الأخضر.', emoji: '🔄' },
    { title: 'حفظ G-Code', desc: 'Save G-Code → حفظ الملف بصيغة .nc أو .gcode. هذا الملف جاهز للتحميل على ماكينة CNC مباشرة.', emoji: '💾' },
  ];

  return (
    <SlideLayout slideIndex={slideIndex} sectionId="preparation" presenterName="دعاء"
      title="Fab Modules" titleAccent="— خطوات التحويل"
      category="التجهيز" icon={<Code size={24} />}>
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
              src="/assets/images/الفرد_16_رحمة_عرفة.jpeg" 
              alt="رحمة عرفة" 
              caption="شرح رحمة عرفة"
            />
          </div>
        </motion.div>
      </div>
    </SlideLayout>
  );
}

export function Slide_20b_FlatCAM_Settings({ slideIndex }: { slideIndex: number }) {
  const [active, setActive] = useState(0);
  const ops = [
    { name: 'Isolation Routing', desc: 'عزل المسارات النحاسية بحفر خنادق حولها. Tool Dia: 0.1mm. Passes: 2-3 لضمان عزل كامل.', params: ['Tool: V-Bit 0.1mm', 'Passes: 3', 'Overlap: 40%', 'Cut Z: -0.1mm'], color: 'var(--accent)' },
    { name: 'Drilling', desc: 'ثقب الثقوب في أماكن المكونات. يُستخرج تلقائياً من ملف Excellon. كل مقاس ثقب يحتاج بنطة مختلفة.', params: ['Tool: Drill 0.8mm', 'Cut Z: -1.8mm', 'Travel Z: 2mm', 'Feed Rate: 60mm/min'], color: 'var(--accent-secondary)' },
    { name: 'Board Cutout', desc: 'قص حدود اللوحة من الخامة. يستخدم بنطة أعرض (1-2mm) ويمرر عدة مرات بعمق متزايد.', params: ['Tool: Flat 1.5mm', 'Cut Z: -0.5mm/pass', 'Total Depth: -1.8mm', 'Tabs: 4'], color: 'var(--success)' },
  ];

  return (
    <SlideLayout slideIndex={slideIndex} sectionId="preparation" presenterName="هبة"
      title="FlatCAM" titleAccent="— إعدادات الحفر والتصدير"
      category="التجهيز" icon={<Layers size={24} />}>
      <div className="flex-1 flex gap-6">
        <div className="flex flex-col gap-3 w-56">
          {ops.map((op, i) => (
            <motion.button key={i} onClick={() => setActive(i)}
              className="p-4 rounded-xl text-right transition-all"
              style={{
                background: i === active ? op.color + '15' : 'var(--bg-glass)',
                border: `2px solid ${i === active ? op.color : 'var(--border)'}`,
              }}
              initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.1 }} whileHover={{ scale: 1.02 }}>
              <span className="text-base font-bold" style={{ color: i === active ? op.color : 'var(--text-primary)' }}>
                {op.name}
              </span>
            </motion.button>
          ))}
        </div>

        <motion.div key={active} className="flex-1 rounded-2xl p-8 flex flex-col gap-5"
          style={{ background: ops[active].color + '08', border: `1px solid ${ops[active].color}30` }}
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h3 className="text-2xl font-bold font-cairo" style={{ color: ops[active].color }}>{ops[active].name}</h3>
          <p className="text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{ops[active].desc}</p>
          <div className="flex flex-col gap-2">
            <h4 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>الإعدادات:</h4>
            {ops[active].params.map((p, j) => (
              <motion.div key={j} className="flex items-center gap-3 p-3 rounded-lg text-base"
                style={{ background: 'var(--bg-glass)', border: '1px solid var(--border)' }}
                initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + j * 0.08 }}>
                <span className="w-3 h-3 rounded-full" style={{ background: ops[active].color }} />
                <code className="font-mono" style={{ color: ops[active].color }}>{p}</code>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </SlideLayout>
  );
}

export function Slide_17a_GerbView_Open({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="preparation" presenterName="مارينا إيهاب" title="GerbView Open" titleAccent="" category="التجهيز" icon={<Layers size={24} />}>
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<Layers size={22} />} title="GerbView" border="gold">
            <p className="text-lg">فتح الملفات والتأكد منها.</p>
          </BulletCard>
        </div>
        <div className="flex-1 min-h-[300px]">
          <InteractiveImage src="/assets/images/الفرد_17_مارينا_إيهاب.jpeg" alt="مارينا إيهاب" caption="شرح" />
        </div>
      </div>
    </SlideLayout>
  );
}

export function Slide_19a_FabModules_Intro({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="preparation" presenterName="ميار هشام" title="Fab Modules Intro" titleAccent="" category="التجهيز" icon={<Layers size={24} />}>
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<Layers size={22} />} title="Fab Modules" border="blue">
            <p className="text-lg">توليد مسارات الحفر بسهولة.</p>
          </BulletCard>
        </div>
        <div className="flex-1 min-h-[300px]">
          <InteractiveImage src="/assets/images/الفرد_19_ميار_هشام.jpeg" alt="ميار هشام" caption="شرح" />
        </div>
      </div>
    </SlideLayout>
  );
}

export function Slide_20a_FlatCAM_Intro({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="preparation" presenterName="منة هشام" title="FlatCAM Intro" titleAccent="" category="التجهيز" icon={<Layers size={24} />}>
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<Layers size={22} />} title="FlatCAM" border="green">
            <p className="text-lg">تحويل ملفات الجربر إلى G-Code متقدم.</p>
          </BulletCard>
        </div>
        <div className="flex-1 min-h-[300px]">
          <InteractiveImage src="/assets/images/الفرد_20_منة_هشام.jpeg" alt="منة هشام" caption="شرح" />
        </div>
      </div>
    </SlideLayout>
  );
}
