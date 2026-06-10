import { motion } from 'framer-motion';
import { InteractiveImage } from '../../components/InteractiveImage';
import { PenTool, Box, Layers } from 'lucide-react';
import SlideLayout from '../../components/SlideLayout';
import { BulletCard } from '../../components/InteractiveComponents';
import { FlipCard, TabPanel, InteractiveTimeline, AnimatedDiagram, StatCard } from '../../components/InteractiveWorkflow';
import { useState } from 'react';

/* ===========================================
   الفرد 13: أحمد محمد — TinkerCAD
   شريحتان
   =========================================== */

export function Slide_13a_TinkerCAD_Intro({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="design" presenterName="أحمد محمد"
      title="TinkerCAD" titleAccent="— التصميم ثلاثي الأبعاد"
      category="التصميم" icon={<Box size={22} />}>
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-4">
          <BulletCard icon={<Box size={20} />} title="ما هو TinkerCAD؟" border="gold" delay={0.1}>
            <p className="text-slide-md leading-relaxed">
              أداة تصميم ثلاثية الأبعاد مجانية من Autodesk تعمل عبر المتصفح.
              تتيح بناء نماذج 3D بسحب وإسقاط أشكال هندسية أساسية ثم دمجها أو طرحها
              لتشكيل أجزاء الماكينة بشكل بصري سهل.
            </p>
          </BulletCard>

          <BulletCard icon={<PenTool size={20} />} title="لماذا استخدمناه؟" border="blue" delay={0.2}>
            <p className="text-slide-md leading-relaxed">
              يوفر تصوراً مرئياً كاملاً لشكل الماكينة قبل البناء الفعلي — يساعد
              في اكتشاف مشاكل التجميع مبكراً. يمكن تصدير STL للطباعة ثلاثية الأبعاد.
            </p>
          </BulletCard>

          <motion.div className="grid grid-cols-3 gap-3 mt-auto"
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <StatCard icon="🌐" value="عبر المتصفح" label="بدون تثبيت" delay={0.5} />
            <StatCard icon="🆓" value="مجاني" label="Autodesk" delay={0.6} />
            <StatCard icon="📦" value="STL / OBJ" label="التصدير" delay={0.7} />
          </motion.div>
        </div>

        <div className="flex flex-col gap-3">
          <InteractiveImage
            src="/assets/images/الفرد_13_أحمد_محمد.jpeg"
            alt="TinkerCAD — أحمد محمد"
            caption="نموذج TinkerCAD للماكينة"
          />
        </div>
      </div>
    </SlideLayout>
  );
}

export function Slide_13b_TinkerCAD_Steps({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="design" presenterName="أحمد محمد"
      title="مراحل النمذجة" titleAccent="في TinkerCAD"
      category="التصميم" icon={<Layers size={22} />}>
      <div className="flex-1 flex gap-5">
        <InteractiveTimeline
          title="خطوات بناء النموذج ثلاثي الأبعاد"
          steps={[
            { title: 'إنشاء مشروع جديد', icon: '📐', description: 'فتح TinkerCAD عبر المتصفح → New Design → تحديد مساحة العمل بأبعاد الماكينة الفعلية (400×300×120mm). يتم ضبط الوحدات على المليمتر لدقة أفضل.' },
            { title: 'بناء القاعدة', icon: '🏗️', description: 'سحب مكعب (Box) وضبط أبعاده ليمثل قاعدة الألومنيوم. إضافة ثقوب التثبيت باستخدام أسطوانات مطروحة (Hole) في الأركان الأربعة.' },
            { title: 'إضافة السكك والأعمدة', icon: '📏', description: 'نسخ أشكال مستطيلة لتمثيل سكك V-Slot الأربعة. محاذاتها بدقة مع القاعدة باستخدام أداة Align لضمان التوازي.' },
            { title: 'تركيب الجسر والمحاور', icon: '🔧', description: 'بناء الجسر العلوي (Gantry) مع حامل المحور Z والمغزل. التأكد من عدم وجود تداخل بين الأجزاء باستخدام Group.' },
            { title: 'المراجعة والتصدير', icon: '✅', description: 'تدوير النموذج 360° للتحقق من التناسق. تصدير بصيغة STL للأجزاء التي تحتاج طباعة ثلاثية الأبعاد. يمكن أيضاً تصدير OBJ للعرض.' },
          ]}
        />
      </div>
    </SlideLayout>
  );
}

/* ===========================================
   الفرد 14: مروة عبد العال — KiCad
   شريحتان
   =========================================== */

export function Slide_14a_KiCad_Intro({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="design" presenterName="مروة عبد العال"
      title="KiCad" titleAccent="— تصميم الدوائر الإلكترونية"
      category="التصميم" icon={<Layers size={22} />}>
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-4">
          <BulletCard icon={<Layers size={20} />} title="ما هو KiCad؟" border="gold" delay={0.1}>
            <p className="text-slide-md leading-relaxed">
              حزمة برمجية متكاملة مفتوحة المصدر لتصميم المخططات الإلكترونية (Schematic)
              وتحويلها إلى لوحات مطبوعة PCB — وهذا هو الهدف الأساسي لماكينة CNC.
            </p>
          </BulletCard>

          <div className="grid grid-cols-2 gap-3">
            <FlipCard
              frontIcon="📋"
              frontTitle="Schematic Editor"
              frontSubtitle="رسم المخطط المنطقي"
              backContent={
                <p>يتم رسم الدائرة باستخدام رموز المكونات (مقاومة، مكثف، IC).
                نضغط حرف A للبحث عن الرموز ثم نوصلها بأداة Wire.</p>
              }
              height="150px"
            />
            <FlipCard
              frontIcon="🔍"
              frontTitle="ERC Check"
              frontSubtitle="فحص القواعد الكهربية"
              backContent={
                <p>Electrical Rules Check — التأكد أن الدائرة منطقية وسليمة كهربائياً.
                يكشف الأسلاك غير الموصلة والدبابيس المتعارضة.</p>
              }
              height="150px"
              color="var(--success)"
            />
          </div>

          <AnimatedDiagram
            title="سير العمل في KiCad"
            nodes={[
              { label: 'Schematic', icon: '📋', detail: 'رسم المخطط المنطقي — إضافة المكونات والتوصيلات' },
              { label: 'ERC', icon: '✅', detail: 'فحص القواعد الكهربية والتأكد من سلامة الدائرة' },
              { label: 'Footprints', icon: '👣', detail: 'ربط كل مكون بشكله الفيزيائي (SMD أو THT)' },
              { label: 'PCB', icon: '🔲', detail: 'تحويل المخطط إلى تصميم اللوحة المطبوعة' },
            ]}
          />
        </div>

        <div className="flex flex-col gap-3">
          <InteractiveImage
            src="/assets/images/الفرد_15_منار_محمد (2).jpeg"
            alt="KiCad Schematic"
            caption="واجهة KiCad — المخطط الكهربي"
          />
        </div>
      </div>
    </SlideLayout>
  );
}

export function Slide_14b_KiCad_Schematic({ slideIndex }: { slideIndex: number }) {
  const [activeComp, setActiveComp] = useState(0);
  const components = [
    { name: 'المقاومات', symbol: 'R', desc: 'تحديد التيار المار في الدائرة. استخدمنا مقاومات 10kΩ للسحب (Pull-up) و100Ω لحماية LED. نضغط A ونبحث عن R لإضافتها.', color: '#FF6B6B' },
    { name: 'المكثفات', symbol: 'C', desc: 'تصفية التشويش من خطوط الطاقة. مكثفات 100µF للتنعيم و100nF للتصفية عالية التردد بالقرب من كل IC.', color: '#48CAE4' },
    { name: 'المنظمات', symbol: 'U', desc: 'تحويل 24V إلى 5V و3.3V لتغذية الإلكترونيات. LM7805 للـ 5V وAMS1117 للـ 3.3V. يتم توصيلها بأداة Wire.', color: '#00B894' },
    { name: 'الموصلات', symbol: 'J', desc: 'أطراف التوصيل للمحركات والمغزل والحساسات. موصلات JST ذات قفل لمنع الانفصال أثناء الاهتزاز.', color: '#FDCB6E' },
  ];

  return (
    <SlideLayout slideIndex={slideIndex} sectionId="design" presenterName="مروة عبد العال"
      title="رسم الدائرة" titleAccent="(Schematic)"
      category="التصميم" icon={<Layers size={22} />}>
      <div className="flex-1 flex gap-5">
        <div className="flex flex-col gap-2 w-48 flex-shrink-0">
          {components.map((comp, i) => (
            <motion.button key={i} onClick={() => setActiveComp(i)}
              className="p-3 rounded-xl text-right transition-all"
              style={{
                background: i === activeComp ? comp.color + '15' : 'var(--bg-glass)',
                border: `2px solid ${i === activeComp ? comp.color : 'var(--border)'}`,
              }}
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.08 }} whileHover={{ scale: 1.02 }}>
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-black font-mono"
                  style={{ background: comp.color + '20', color: comp.color }}>{comp.symbol}</span>
                <span className="text-slide-sm font-bold" style={{ color: i === activeComp ? comp.color : 'var(--text-primary)' }}>
                  {comp.name}
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        <motion.div key={activeComp} className="flex-1 rounded-xl p-5 flex flex-col gap-4"
          style={{ background: components[activeComp].color + '08', border: `1px solid ${components[activeComp].color}30` }}
          initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }}>
          <div className="flex items-center gap-3">
            <span className="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-black font-mono"
              style={{ background: components[activeComp].color + '20', color: components[activeComp].color }}>
              {components[activeComp].symbol}
            </span>
            <h3 className="text-slide-lg font-bold font-cairo" style={{ color: components[activeComp].color }}>
              {components[activeComp].name}
            </h3>
          </div>
          <p className="text-slide-md leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {components[activeComp].desc}
          </p>
          <div className="flex-1">
            <InteractiveImage
              src="/assets/images/الفرد_15_منار_محمد (3).jpeg"
              alt="KiCad Components"
              caption="المكونات في المخطط"
            />
          </div>
        </motion.div>
      </div>
    </SlideLayout>
  );
}

/* ===========================================
   الفرد 15: منار محمد — PCB Layout
   شريحتان
   =========================================== */

export function Slide_15a_PCB_Layout({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="design" presenterName="منار محمد"
      title="تصميم لوحة PCB" titleAccent="— توزيع المكونات"
      category="التصميم" icon={<Layers size={22} />}>
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-3">
          <TabPanel
            tabs={[
              {
                label: '👣 Footprints',
                content: (
                  <div className="flex flex-col gap-3">
                    <h4 className="text-slide-md font-bold font-cairo" style={{ color: 'var(--accent)' }}>
                      ربط المكونات ببصماتها
                    </h4>
                    <p className="text-slide-md leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      في هذه المرحلة نحدد الشكل الفيزيائي لكل قطعة على الواقع.
                      هل المقاومة صغيرة جداً (SMD) أم كبيرة Through-Hole (THT)؟
                    </p>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <div className="p-2 rounded-lg text-center" style={{ background: 'var(--accent-glow)', border: '1px solid var(--accent)' }}>
                        <div className="text-slide-sm font-bold" style={{ color: 'var(--accent)' }}>SMD</div>
                        <div className="text-slide-sm" style={{ color: 'var(--text-muted)' }}>Surface Mount</div>
                      </div>
                      <div className="p-2 rounded-lg text-center" style={{ background: 'rgba(0,184,148,0.1)', border: '1px solid var(--success)' }}>
                        <div className="text-slide-sm font-bold" style={{ color: 'var(--success)' }}>THT</div>
                        <div className="text-slide-sm" style={{ color: 'var(--text-muted)' }}>Through-Hole</div>
                      </div>
                    </div>
                  </div>
                ),
              },
              {
                label: '🔲 المسارات',
                content: (
                  <div className="flex flex-col gap-3">
                    <h4 className="text-slide-md font-bold font-cairo" style={{ color: 'var(--accent)' }}>
                      رسم المسارات (Routing)
                    </h4>
                    <p className="text-slide-md leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      بعد ترتيب المكونات، نقوم برسم مسارات النحاس التي تصل بينها.
                      نراعي عرض المسار حسب التيار المار — مسارات القدرة أعرض من مسارات الإشارة.
                    </p>
                  </div>
                ),
              },
              {
                label: '📏 القواعد',
                content: (
                  <div className="flex flex-col gap-3">
                    <h4 className="text-slide-md font-bold font-cairo" style={{ color: 'var(--accent)' }}>
                      قواعد التصميم (Design Rules)
                    </h4>
                    <p className="text-slide-md leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      المسافة الأدنى بين مسارين: 0.2mm. عرض المسار الأدنى: 0.25mm.
                      قطر الثقب الأدنى: 0.3mm. هذه القيم تتناسب مع قدرات ماكينة CNC.
                    </p>
                  </div>
                ),
              },
            ]}
          />
        </div>

        <div className="flex flex-col gap-3">
          <InteractiveImage
            src="/assets/images/الفرد_15_منار_محمد (4).jpeg"
            alt="PCB Layout"
            caption="تصميم اللوحة — توزيع المكونات والمسارات"
          />
        </div>
      </div>
    </SlideLayout>
  );
}

export function Slide_15b_PCB_Export({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="design" presenterName="منار محمد"
      title="التوصيلات" titleAccent="وملفات التصنيع"
      category="التصميم" icon={<PenTool size={22} />}>
      <div className="flex-1 flex gap-5">
        <InteractiveTimeline
          title="خطوات التصدير للتصنيع"
          steps={[
            { title: 'فحص DRC نهائي', icon: '✅', description: 'تشغيل Design Rule Check للتأكد من خلو التصميم من أخطاء — لا مسارات متقاطعة ولا ثقوب متداخلة. يجب ألا يكون هناك أي أخطاء قبل المتابعة.' },
            { title: 'إنشاء مناطق النحاس', icon: '🔲', description: 'إضافة Ground Plane (مساحة نحاس أرضية) لتحسين الأداء الكهربي وتقليل التشويش الكهرومغناطيسي. يتم رسمها حول حدود اللوحة.' },
            { title: 'تصدير Gerber', icon: '📤', description: 'File → Fabrication Outputs → Gerber. تصدير كل طبقة كملف منفصل — الطبقة النحاسية العلوية والسفلية والثقوب والحواف وطبقة الطباعة.' },
            { title: 'تصدير Drill Files', icon: '🔵', description: 'تصدير ملف الثقوب بصيغة Excellon. يحتوي على إحداثيات ومقاسات كل ثقب في اللوحة. يتم استخدامه لاحقاً في مرحلة التجهيز.' },
          ]}
        />
      </div>
    </SlideLayout>
  );
}
