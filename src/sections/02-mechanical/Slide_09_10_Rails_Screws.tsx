import { motion } from 'framer-motion';
import { InteractiveImage } from '../../components/InteractiveImage';
import { Columns3 as RailSymbol, ArrowLeftRight, CircleDot, Layers } from 'lucide-react';
import SlideLayout from '../../components/SlideLayout';
import { BulletCard } from '../../components/InteractiveComponents';
import { useState } from 'react';

/* ===========================================
   الفرد 09: زينب حجاج — سكك الألومنيوم (Linear Rails)
   شريحتان
   =========================================== */

export function Slide_09a_Rails_Overview({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout
      slideIndex={slideIndex}
      sectionId="mechanical"
      presenterName="زينب حجاج"
      title="الموجهات الخطية"
      titleAccent="(Linear Rails)"
      category="الأجزاء الميكانيكية"
      icon={<RailSymbol size={24} />}
    >
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<RailSymbol size={22} />} title="ما هي الموجهات الخطية؟" border="gold" delay={0.1}>
            <p className="text-lg leading-relaxed">
              قضبان معدنية دقيقة الصنع تحدد مسار حركة المحاور.
              تضمن أن الحركة تكون مستقيمة تماماً بدون انحراف أو اهتزاز —
              وهي عنصر حرج في تحديد دقة الحفر النهائية.
            </p>
          </BulletCard>

          <BulletCard icon={<Layers size={22} />} title="لماذا سكك الألومنيوم V-Slot؟" border="blue" delay={0.3}>
            <p className="text-lg leading-relaxed">
              سكك V-Slot من الألومنيوم المبثوق (Extruded) توفر مساراً دقيقاً باستخدام
              عجلات مطاطية بدلاً من الكرات الفولاذية. أبسط في التركيب وأقل تكلفة
              مع دقة كافية لتطبيقات PCB.
            </p>
          </BulletCard>

          <motion.div
            className="grid grid-cols-3 gap-4 mt-auto"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            {[
              { label: 'المادة', value: '6063-T5 ألومنيوم', icon: '🔩' },
              { label: 'المقطع', value: '20×40mm V-Slot', icon: '📐' },
              { label: 'العدد', value: '4 سكك (2X + 1Y + 1Z)', icon: '📏' },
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
            <RailSymbol size={48} style={{ color: 'var(--accent)' }} />
            <span className="text-lg">صورة سكة الألومنيوم V-Slot</span>
          </motion.div>

          <motion.div
            className="p-4 rounded-xl"
            style={{ background: 'var(--accent-glow)', border: '1px solid var(--accent)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <p className="text-base text-center font-semibold" style={{ color: 'var(--text-secondary)' }}>
              💡 الحركة على السكة تتم بعجلات Delrin مع إمكانية ضبط الشد لمنع الخلوص
            </p>
          </motion.div>
        </div>
      </div>
    </SlideLayout>
  );
}

export function Slide_09b_Rails_Comparison({ slideIndex }: { slideIndex: number }) {
  const [selected, setSelected] = useState(0);

  const types = [
    { name: 'V-Slot + عجلات', pros: ['تكلفة منخفضة', 'سهولة التركيب', 'صيانة بسيطة', 'متوفرة بكثرة'], cons: ['دقة أقل من البلي', 'تآكل العجلات مع الوقت'], verdict: 'اختيارنا ✓', color: 'var(--accent)' },
    { name: 'MGN Linear Rail', pros: ['دقة عالية جداً', 'احتكاك منخفض', 'عمر طويل'], cons: ['تكلفة مرتفعة', 'تركيب أصعب', 'تحتاج تشحيم دوري'], verdict: 'مكلفة للمشاريع التعليمية', color: 'var(--accent-secondary)' },
    { name: 'قضبان SBR مستديرة', pros: ['عزم عالي', 'تحمل أحمال كبيرة'], cons: ['حجم كبير', 'مناسبة للماكينات الصناعية فقط', 'ثقيلة'], verdict: 'غير مناسبة لمشروعنا', color: 'var(--danger)' },
  ];

  return (
    <SlideLayout
      slideIndex={slideIndex}
      sectionId="mechanical"
      presenterName="زينب حجاج"
      title="مقارنة أنواع الموجهات"
      titleAccent="— لماذا V-Slot؟"
      category="الأجزاء الميكانيكية"
      icon={<ArrowLeftRight size={24} />}
    >
      <div className="flex-1 flex gap-5">
        {types.map((type, i) => (
          <motion.div
            key={i}
            onClick={() => setSelected(i)}
            className="flex-1 rounded-2xl p-6 flex flex-col gap-4 cursor-pointer transition-all"
            style={{
              background: i === selected ? type.color + '10' : 'var(--bg-glass)',
              border: `2px solid ${i === selected ? type.color : 'var(--border)'}`,
            }}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.15 }}
            whileHover={{ y: -3 }}
          >
            <h3 className="text-xl font-bold font-cairo" style={{ color: type.color }}>{type.name}</h3>

            <div className="flex-1 flex flex-col gap-2">
              <h5 className="text-sm font-bold" style={{ color: 'var(--success)' }}>المميزات:</h5>
              {type.pros.map((p, j) => (
                <div key={j} className="flex items-center gap-2 text-base" style={{ color: 'var(--text-secondary)' }}>
                  <span style={{ color: 'var(--success)' }}>✓</span> {p}
                </div>
              ))}

              <h5 className="text-sm font-bold mt-2" style={{ color: 'var(--danger)' }}>العيوب:</h5>
              {type.cons.map((c, j) => (
                <div key={j} className="flex items-center gap-2 text-base" style={{ color: 'var(--text-secondary)' }}>
                  <span style={{ color: 'var(--danger)' }}>✗</span> {c}
                </div>
              ))}
            </div>

            <div className="p-3 rounded-xl text-base text-center font-bold"
              style={{
                background: i === 0 ? type.color + '20' : 'var(--bg-card)',
                color: i === 0 ? type.color : 'var(--text-muted)',
              }}>
              {type.verdict}
            </div>
          </motion.div>
        ))}
      </div>
    </SlideLayout>
  );
}

/* ===========================================
   الفرد 10: زينب المعز — البراغي الكروية (Ball Screws)
   شريحتان
   =========================================== */

export function Slide_10a_BallScrew_Overview({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout
      slideIndex={slideIndex}
      sectionId="mechanical"
      presenterName="زينب المعز"
      title="البراغي الكروية"
      titleAccent="(Ball Screws / Lead Screws)"
      category="الأجزاء الميكانيكية"
      icon={<CircleDot size={24} />}
    >
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<CircleDot size={22} />} title="ما هي البراغي الكروية؟" border="gold" delay={0.1}>
            <p className="text-lg leading-relaxed">
              نظام نقل الحركة الذي يحوّل الدوران (من المحرك الخطوي) إلى حركة خطية مستقيمة.
              البرغي يدور → الصامولة (Nut) تتحرك في خط مستقيم → تحريك المحور.
            </p>
          </BulletCard>

          <BulletCard icon={<Layers size={22} />} title="أهميتها في دقة الماكينة" border="green" delay={0.3}>
            <p className="text-lg leading-relaxed">
              الخطوة (Lead/Pitch) تحدد مقدار الحركة الخطية لكل دورة.
              مع محرك 200 خطوة/دورة وبرغي بخطوة 8mm:
            </p>
            <div className="mt-3 p-3 rounded-lg text-center" style={{ background: 'var(--bg-card)' }}>
              <span className="text-2xl font-black font-cairo" style={{ color: 'var(--accent)' }}>
                8mm ÷ 200 = 0.04mm لكل خطوة
              </span>
            </div>
          </BulletCard>

          <motion.div
            className="grid grid-cols-3 gap-4 mt-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {[
              { label: 'نوع', value: 'T8 Lead Screw', icon: '🔩' },
              { label: 'الخطوة', value: '8mm/دورة', icon: '📏' },
              { label: 'القطر', value: '8mm', icon: '📐' },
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

        <div className="flex flex-col gap-4 items-center justify-center">
          {/* Animation: Rotation → Linear motion */}
          <motion.div
            className="w-full p-6 rounded-2xl"
            style={{ background: 'var(--bg-glass)', border: '1px solid var(--border)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="text-lg font-bold font-cairo mb-4 text-center" style={{ color: 'var(--accent)' }}>
              مبدأ التحويل: دوران ← حركة خطية
            </h4>
            <svg viewBox="0 0 400 150" className="w-full">
              {/* Screw shaft */}
              <line x1="50" y1="75" x2="350" y2="75" stroke="var(--border)" strokeWidth="6" strokeLinecap="round" />
              {/* Screw threads */}
              {[...Array(15)].map((_, i) => (
                <line key={i} x1={70 + i * 20} y1="60" x2={60 + i * 20} y2="90"
                  stroke="var(--accent)" strokeWidth="2" opacity="0.5" />
              ))}
              {/* Nut */}
              <motion.g
                animate={{ x: [0, 120, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <rect x="140" y="50" width="40" height="50" rx="6"
                  fill="var(--accent)" opacity="0.3" stroke="var(--accent)" strokeWidth="2" />
                <text x="160" y="80" textAnchor="middle" fontSize="12" fill="var(--text-primary)">Nut</text>
              </motion.g>
              {/* Motor */}
              <rect x="15" y="55" width="40" height="40" rx="8" fill="var(--bg-card)" stroke="var(--accent-secondary)" strokeWidth="2" />
              <motion.circle cx="35" cy="75" r="6" fill="var(--accent-secondary)"
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                style={{ transformOrigin: '35px 75px' }}
              />
              <text x="35" y="110" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Motor</text>
            </svg>
          </motion.div>

          <div className="flex-1 min-h-[300px]">
            <InteractiveImage 
              src="/assets/images/الفرد_10_زينب_المعز.jpeg" 
              alt="زينب المعز" 
              caption="شرح زينب المعز"
            />
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}

export function Slide_10b_BallScrew_Types({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout
      slideIndex={slideIndex}
      sectionId="mechanical"
      presenterName="زينب المعز"
      title="أنواع أنظمة نقل الحركة"
      titleAccent="— المقارنة"
      category="الأجزاء الميكانيكية"
      icon={<ArrowLeftRight size={24} />}
    >
      <div className="flex-1 flex flex-col gap-5">
        <div className="grid grid-cols-3 gap-5 flex-1">
          {[
            {
              name: 'Lead Screw (T8)',
              desc: 'برغي شبه منحرف بسيط — احتكاك أعلى لكن تكلفة أقل بكثير',
              pros: ['تكلفة منخفضة جداً', 'بسيط ومتوفر', 'قفل ذاتي (Anti-backlash)', 'صيانة سهلة'],
              verdict: 'اختيارنا ✓',
              color: 'var(--accent)',
              selected: true,
            },
            {
              name: 'Ball Screw (SFU)',
              desc: 'برغي كروي مع كرات فولاذية — احتكاك شبه معدوم',
              pros: ['كفاءة 90%+', 'دقة استثنائية', 'سرعات عالية', 'عمر طويل'],
              verdict: 'مكلف — للماكينات المتقدمة',
              color: 'var(--accent-secondary)',
              selected: false,
            },
            {
              name: 'Belt Drive (GT2)',
              desc: 'سير مسنن — سرعة عالية لكن دقة أقل',
              pros: ['سرعة عالية جداً', 'تكلفة منخفضة', 'خفيف الوزن'],
              verdict: 'غير مناسب — لا يتحمل حمل الحفر',
              color: 'var(--danger)',
              selected: false,
            },
          ].map((type, i) => (
            <motion.div
              key={i}
              className="rounded-2xl p-6 flex flex-col gap-4 relative"
              style={{
                background: type.selected ? type.color + '10' : 'var(--bg-glass)',
                border: `2px solid ${type.selected ? type.color : 'var(--border)'}`,
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.15 }}
              whileHover={{ y: -4 }}
            >
              {type.selected && (
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-sm font-bold"
                  style={{ background: type.color, color: 'var(--bg-primary)' }}>
                  ✓ اختيارنا
                </div>
              )}

              <h3 className="text-xl font-bold font-cairo" style={{ color: type.color }}>{type.name}</h3>
              <p className="text-base" style={{ color: 'var(--text-muted)' }}>{type.desc}</p>

              <div className="flex-1 flex flex-col gap-2">
                {type.pros.map((p, j) => (
                  <div key={j} className="flex items-center gap-2 text-base" style={{ color: 'var(--text-secondary)' }}>
                    <span style={{ color: 'var(--success)' }}>✓</span> {p}
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-xl text-base text-center font-bold"
                style={{
                  background: type.selected ? type.color + '20' : 'var(--bg-card)',
                  color: type.selected ? type.color : 'var(--text-muted)',
                }}>
                {type.verdict}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
}
