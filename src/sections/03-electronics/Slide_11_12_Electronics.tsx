import { motion } from 'framer-motion';
import { InteractiveImage } from '../../components/InteractiveImage';
import { Cpu, Layers, Zap, CircuitBoard, Shield } from 'lucide-react';
import SlideLayout from '../../components/SlideLayout';
import { BulletCard } from '../../components/InteractiveComponents';
import { useState } from 'react';

/* ===========================================
   الفرد 11: رنيا — لوحة التحكم MKS DLC32
   شريحتان
   =========================================== */

export function Slide_11a_Controller_Overview({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout
      slideIndex={slideIndex}
      sectionId="electronics"
      presenterName="رنيا"
      title="لوحة التحكم"
      titleAccent="MKS DLC32"
      category="الأجزاء الإلكترونية"
      icon={<Cpu size={24} />}
    >
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<Cpu size={22} />} title="ما هي MKS DLC32؟" border="gold" delay={0.1}>
            <p className="text-lg leading-relaxed">
              لوحة تحكم متكاملة مبنية على معالج ESP32 ثنائي النواة بتردد 240MHz.
              تقرأ أوامر G-Code وتحوّلها إلى إشارات تحكم في المحركات والمغزل وحساسات الحدود.
              تعمل بنظام GRBL مفتوح المصدر — المعيار الصناعي لماكينات CNC المكتبية.
            </p>
          </BulletCard>

          <BulletCard icon={<Zap size={22} />} title="لماذا اخترناها؟" border="blue" delay={0.3}>
            <p className="text-lg leading-relaxed">
              تدعم WiFi مدمج للتحكم اللاسلكي، بطاقة SD لتشغيل ملفات G-Code مباشرة بدون كمبيوتر،
              وشاشة TFT ملونة اختيارية للتحكم المحلي — كل ذلك بسعر معقول ومجتمع دعم نشط.
            </p>
          </BulletCard>

          <motion.div
            className="grid grid-cols-2 gap-4 mt-auto"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            {[
              { label: 'المعالج', value: 'ESP32 — 240MHz', icon: '🧠' },
              { label: 'النظام', value: 'GRBL v1.1', icon: '💻' },
              { label: 'المحاور', value: '3 محاور (XYZ)', icon: '📐' },
              { label: 'الاتصال', value: 'USB + WiFi + SD', icon: '📡' },
            ].map((spec, i) => (
              <div key={i} className="p-4 rounded-xl text-center"
                style={{ background: 'var(--bg-glass)', border: '1px solid var(--border)' }}>
                <div className="text-2xl mb-2">{spec.icon}</div>
                <div className="text-sm" style={{ color: 'var(--text-muted)' }}>{spec.label}</div>
                <div className="text-base font-bold font-cairo" style={{ color: 'var(--accent)' }}>{spec.value}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="flex flex-col gap-4">
          <motion.div
            className="img-placeholder flex-1 rounded-2xl min-h-[280px]"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <CircuitBoard size={48} style={{ color: 'var(--accent)' }} />
            <span className="text-lg">صورة لوحة MKS DLC32</span>
          </motion.div>

          <motion.div
            className="p-4 rounded-xl"
            style={{ background: 'var(--accent-glow)', border: '1px solid var(--accent)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <p className="text-base text-center font-semibold" style={{ color: 'var(--text-secondary)' }}>
              💡 GRBL — يستقبل G-Code عبر USB/WiFi ويحوّله إلى نبضات Step/Dir للمحركات
            </p>
          </motion.div>
        </div>
      </div>
    </SlideLayout>
  );
}

export function Slide_11b_Controller_Pins({ slideIndex }: { slideIndex: number }) {
  const [selectedPin, setSelectedPin] = useState(0);

  const pinGroups = [
    {
      name: 'منافذ المحركات',
      desc: 'ثلاث منافذ لتوصيل مشغلات المحركات الخطوية (Stepper Drivers) — محرك لكل محور. كل منفذ يوفر إشارات STEP وDIR وENABLE للتحكم في سرعة واتجاه الدوران.',
      pins: ['X-STEP, X-DIR', 'Y-STEP, Y-DIR', 'Z-STEP, Z-DIR'],
      color: 'var(--accent)',
      icon: '⚙️',
    },
    {
      name: 'منفذ المغزل',
      desc: 'خرج PWM للتحكم في سرعة المغزل. يدعم إشارة PWM بتردد حتى 10kHz مع تحكم خطي في السرعة من 0 إلى 100%. يمكن ضبطه من G-Code بأمر S (مثل S1000).',
      pins: ['Spindle PWM', 'Spindle Enable', 'GND'],
      color: 'var(--success)',
      icon: '🔄',
    },
    {
      name: 'حساسات الحدود',
      desc: 'ثلاثة مداخل رقمية لحساسات نهاية المشوار (Limit Switches). عند تفعيلها تتوقف الماكينة فوراً لحماية نفسها من تجاوز الحدود الميكانيكية.',
      pins: ['X-LIMIT', 'Y-LIMIT', 'Z-LIMIT'],
      color: 'var(--danger)',
      icon: '🚦',
    },
    {
      name: 'منفذ الطاقة',
      desc: 'مدخل الطاقة الرئيسي 24V DC مع منظم جهد داخلي 3.3V للمعالج. يجب استخدام مزود طاقة بقدرة 5A على الأقل لتشغيل اللوحة والمحركات معاً.',
      pins: ['VIN 24V', 'GND', '3.3V Internal'],
      color: 'var(--accent-secondary)',
      icon: '🔋',
    },
  ];

  return (
    <SlideLayout
      slideIndex={slideIndex}
      sectionId="electronics"
      presenterName="رنيا"
      title="مكونات لوحة التحكم"
      titleAccent="— استكشاف تفاعلي"
      category="الأجزاء الإلكترونية"
      icon={<Layers size={24} />}
    >
      <div className="flex-1 flex gap-6">
        {/* Pin group selector */}
        <div className="flex flex-col gap-3 w-60">
          {pinGroups.map((group, i) => (
            <motion.button
              key={i}
              onClick={() => setSelectedPin(i)}
              className="p-4 rounded-xl text-right transition-all"
              style={{
                background: i === selectedPin ? group.color + '15' : 'var(--bg-glass)',
                border: `2px solid ${i === selectedPin ? group.color : 'var(--border)'}`,
              }}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{group.icon}</span>
                <span className="text-base font-bold" style={{ color: i === selectedPin ? group.color : 'var(--text-primary)' }}>
                  {group.name}
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Detail panel */}
        <motion.div
          key={selectedPin}
          className="flex-1 rounded-2xl p-8 flex flex-col gap-5"
          style={{
            background: pinGroups[selectedPin].color + '08',
            border: `1px solid ${pinGroups[selectedPin].color}30`,
          }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="flex items-center gap-4">
            <span className="text-4xl">{pinGroups[selectedPin].icon}</span>
            <h3 className="text-2xl font-bold font-cairo" style={{ color: pinGroups[selectedPin].color }}>
              {pinGroups[selectedPin].name}
            </h3>
          </div>

          <p className="text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {pinGroups[selectedPin].desc}
          </p>

          <div className="flex flex-col gap-2">
            <h4 className="text-base font-bold font-cairo" style={{ color: 'var(--text-primary)' }}>الأطراف (Pins):</h4>
            {pinGroups[selectedPin].pins.map((pin, j) => (
              <motion.div
                key={j}
                className="flex items-center gap-3 p-3 rounded-lg text-base"
                style={{ background: 'var(--bg-glass)', border: '1px solid var(--border)' }}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + j * 0.1 }}
              >
                <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: pinGroups[selectedPin].color }} />
                <code className="font-mono text-base" style={{ color: pinGroups[selectedPin].color }}>{pin}</code>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </SlideLayout>
  );
}

/* ===========================================
   الفرد 12: آية صلاح — القدرة والمشغلات والحساسات
   شريحتان
   =========================================== */

export function Slide_12a_Power_Drivers({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout
      slideIndex={slideIndex}
      sectionId="electronics"
      presenterName="آية صلاح"
      title="دائرة القدرة"
      titleAccent="ومشغلات المحركات"
      category="الأجزاء الإلكترونية"
      icon={<Zap size={24} />}
    >
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<Zap size={22} />} title="مزود الطاقة (Power Supply)" border="gold" delay={0.1}>
            <p className="text-lg leading-relaxed">
              مزود طاقة تحويلي (Switching PSU) بجهد 24V DC وتيار 10A — يوفر 240 واط
              كافية لتشغيل المحركات الثلاثة والمغزل ولوحة التحكم في نفس الوقت.
            </p>
          </BulletCard>

          <BulletCard icon={<Settings size={22} />} title="مشغلات المحركات (Stepper Drivers)" border="blue" delay={0.3}>
            <p className="text-lg leading-relaxed">
              نستخدم مشغلات TMC2208 الصامتة — تدعم تقنية StealthChop لتقليل الضوضاء
              مع Microstepping حتى 1/256 لحركة أكثر سلاسة ودقة.
              كل مشغل يتحمل تيار 2A كافي لمحركات NEMA 17.
            </p>
          </BulletCard>

          <motion.div
            className="p-5 rounded-xl"
            style={{ background: 'var(--accent-glow)', border: '1px solid var(--accent)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <h4 className="text-base font-bold font-cairo mb-2" style={{ color: 'var(--accent)' }}>
              🔌 مخطط التوصيل
            </h4>
            <div className="flex items-center gap-3 justify-center text-base" style={{ color: 'var(--text-secondary)' }}>
              <span className="px-3 py-2 rounded-lg" style={{ background: 'var(--bg-card)' }}>
                AC 220V
              </span>
              <span style={{ color: 'var(--accent)' }}>→</span>
              <span className="px-3 py-2 rounded-lg" style={{ background: 'var(--bg-card)' }}>
                PSU 24V DC
              </span>
              <span style={{ color: 'var(--accent)' }}>→</span>
              <span className="px-3 py-2 rounded-lg" style={{ background: 'var(--bg-card)' }}>
                MKS DLC32
              </span>
              <span style={{ color: 'var(--accent)' }}>→</span>
              <span className="px-3 py-2 rounded-lg" style={{ background: 'var(--bg-card)' }}>
                TMC2208 × 3
              </span>
            </div>
          </motion.div>
        </div>

        <div className="flex flex-col gap-4">
          <motion.div
            className="grid grid-cols-2 gap-4"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {[
              { label: 'جهد الدخل', value: 'AC 220V', icon: '🔌' },
              { label: 'جهد الخرج', value: '24V DC', icon: '⚡' },
              { label: 'تيار الخرج', value: '10A', icon: '📊' },
              { label: 'القدرة', value: '240W', icon: '💪' },
              { label: 'مشغلات', value: 'TMC2208 × 3', icon: '⚙️' },
              { label: 'Microstepping', value: '1/16 — 1/256', icon: '🎯' },
            ].map((spec, i) => (
              <div key={i} className="p-4 rounded-xl text-center"
                style={{ background: 'var(--bg-glass)', border: '1px solid var(--border)' }}>
                <div className="text-2xl mb-2">{spec.icon}</div>
                <div className="text-sm" style={{ color: 'var(--text-muted)' }}>{spec.label}</div>
                <div className="text-base font-bold font-cairo" style={{ color: 'var(--accent)' }}>{spec.value}</div>
              </div>
            ))}
          </motion.div>

          <div className="flex-1 min-h-[300px]">
            <InteractiveImage 
              src="/assets/images/الفرد_12_آية_صلاح.jpeg" 
              alt="آية صلاح" 
              caption="شرح آية صلاح"
            />
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}

export function Slide_12b_LimitSwitches({ slideIndex }: { slideIndex: number }) {
  const [activeSwitch, setActiveSwitch] = useState(0);

  const switches = [
    { axis: 'X', position: 'نهاية المحور الأفقي', role: 'تحديد نقطة الصفر الأفقية ومنع تجاوز الحد الميكانيكي', color: 'var(--accent)' },
    { axis: 'Y', position: 'نهاية المحور العمودي', role: 'تحديد نقطة الصفر العمودية ومنع اصطدام الجسر', color: 'var(--accent-secondary)' },
    { axis: 'Z', position: 'أعلى المحور الرأسي', role: 'تحديد الارتفاع الأقصى ومنع رفع المغزل أعلى من اللازم', color: 'var(--success)' },
  ];

  return (
    <SlideLayout
      slideIndex={slideIndex}
      sectionId="electronics"
      presenterName="آية صلاح"
      title="حساسات الحدود"
      titleAccent="(Limit Switches)"
      category="الأجزاء الإلكترونية"
      icon={<Shield size={24} />}
    >
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<Shield size={22} />} title="ما هي حساسات الحدود؟" border="gold" delay={0.1}>
            <p className="text-lg leading-relaxed">
              مفاتيح ميكانيكية صغيرة مثبتة عند نهايات المحاور الثلاثة.
              عندما يصل المحور إلى نهاية مشواره، يضغط على الحساس فيرسل إشارة
              للوحة التحكم لإيقاف الحركة فوراً — نظام حماية أساسي.
            </p>
          </BulletCard>

          <BulletCard icon={<CircuitBoard size={22} />} title="وظيفة Homing" border="green" delay={0.3}>
            <p className="text-lg leading-relaxed">
              بالإضافة للحماية، تُستخدم حساسات الحدود لعملية التصفير (Homing) —
              الماكينة تتحرك ببطء حتى تلمس كل حساس ثم تحسب موقعها الدقيق.
              هذا يضمن تكرارية ممتازة في كل تشغيل.
            </p>
          </BulletCard>

          <motion.div
            className="p-4 rounded-xl"
            style={{ background: 'var(--danger)' + '10', border: '1px solid var(--danger)30' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <p className="text-base font-semibold" style={{ color: 'var(--danger)' }}>
              ⚠️ بدون حساسات الحدود: الماكينة قد تتجاوز حدودها الميكانيكية → كسر الأجزاء أو تلف المحركات
            </p>
          </motion.div>
        </div>

        <div className="flex flex-col gap-4">
          {/* Axis switch selector */}
          <div className="flex gap-3">
            {switches.map((sw, i) => (
              <motion.button
                key={i}
                onClick={() => setActiveSwitch(i)}
                className="flex-1 p-4 rounded-xl text-center transition-all"
                style={{
                  background: i === activeSwitch ? sw.color + '15' : 'var(--bg-glass)',
                  border: `2px solid ${i === activeSwitch ? sw.color : 'var(--border)'}`,
                }}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                whileHover={{ scale: 1.03 }}
              >
                <div className="text-3xl font-black font-cairo" style={{ color: sw.color }}>
                  {sw.axis}
                </div>
                <div className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
                  محور {sw.axis}
                </div>
              </motion.button>
            ))}
          </div>

          <motion.div
            key={activeSwitch}
            className="flex-1 p-6 rounded-2xl"
            style={{
              background: switches[activeSwitch].color + '08',
              border: `1px solid ${switches[activeSwitch].color}30`,
            }}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h4 className="text-xl font-bold font-cairo mb-3" style={{ color: switches[activeSwitch].color }}>
              حساس المحور {switches[activeSwitch].axis}
            </h4>
            <p className="text-base mb-2" style={{ color: 'var(--text-muted)' }}>
              <strong>الموقع:</strong> {switches[activeSwitch].position}
            </p>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {switches[activeSwitch].role}
            </p>
          </motion.div>

          <div className="flex-1 min-h-[300px]">
            <InteractiveImage 
              src="/assets/images/الفرد_12_آية_صلاح.jpeg" 
              alt="آية صلاح" 
              caption="شرح آية صلاح"
            />
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}

// Needed for BulletCard
function Settings(props: { size: number }) {
  return (
    <svg width={props.size} height={props.size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}
