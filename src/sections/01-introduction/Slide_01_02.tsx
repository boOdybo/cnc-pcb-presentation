import { motion } from 'framer-motion';
import { Lightbulb, Zap, Clock, Shield, FlaskConical, ArrowLeftRight } from 'lucide-react';
import { Fragment } from '../../components/Fragment';
import { useFragments } from '../../core/FragmentContext';

// ═══════ SLIDE 1: Project Introduction ═══════
export function Slide_01_Intro({ slideIndex: _si }: { slideIndex: number }) {
  useFragments(3);
  return (
    <div className="slide-viewport">
      <div className="bg-grid" />
      <div className="section-number">01</div>
      <div className="slide-content">
        {/* Header */}
        <div className="slide-header">
          <div className="slide-title-text">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'var(--accent-glow)', color: 'var(--accent)' }}>
              <Lightbulb size={22} />
            </div>
            مقدمة المشروع: <span className="accent">ماكينة CNC لحفر الدوائر المطبوعة</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="slide-category">المقدمة</span>
            <div className="presenter-badge"><span className="badge-dot" /><span>آية فاروق</span></div>
          </div>
        </div>

        <div className="flex gap-8 flex-1">
          {/* Left: Content */}
          <div className="flex-1 flex flex-col gap-5">
            <Fragment index={0}>
              <div className="bullet-card border-gold">
                <div className="flex items-center gap-3 mb-3">
                  <span style={{ color: 'var(--warning)', fontSize: '1.2rem' }}><Zap size={20} /></span>
                  <h4 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>ماكينة CNC — التحكم الرقمي بالحاسوب</h4>
                </div>
                <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  نظام ميكاترونيكي يحوّل الأوامر الرقمية (G-Code) إلى حركة ميكانيكية دقيقة عبر ثلاثة محاور (X, Y, Z) لتنفيذ عمليات الحفر والنقش على لوحات PCB تلقائياً دون تدخل يدوي.
                </p>
              </div>
            </Fragment>

            <Fragment index={1}>
              <div className="bullet-card border-green">
                <div className="flex items-center gap-3 mb-3">
                  <span style={{ color: 'var(--success)', fontSize: '1.2rem' }}><Lightbulb size={20} /></span>
                  <h4 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>فكرة المشروع</h4>
                </div>
                <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  بناء ماكينة CNC مكتبية منخفضة التكلفة قادرة على تصنيع لوحات PCB داخل المعمل الجامعي، بدلاً من الاعتماد على الطرق الكيميائية الخطرة أو الاستيراد المكلف.
                </p>
              </div>
            </Fragment>

            <Fragment index={2}>
              <div className="bullet-card border-blue">
                <div className="flex items-center gap-3 mb-3">
                  <span style={{ color: 'var(--accent)', fontSize: '1.2rem' }}><Shield size={20} /></span>
                  <h4 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>أهمية المشروع الهندسية</h4>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {[
                    { icon: <Clock size={14} />, text: 'توفير الوقت — دقائق بدل أسابيع' },
                    { icon: <Shield size={14} />, text: 'بيئة آمنة — بدون أحماض كيميائية' },
                    { icon: <Zap size={14} />, text: 'دقة عالية تصل إلى 0.1mm' },
                    { icon: <FlaskConical size={14} />, text: 'تطبيق عملي متكامل' },
                  ].map((item, i) => (
                    <motion.div key={i} className="flex items-center gap-2 text-sm p-3 rounded-lg"
                      style={{ background: 'var(--bg-glass)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}
                      initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.1 }}>
                      <span style={{ color: 'var(--accent)' }}>{item.icon}</span>
                      {item.text}
                    </motion.div>
                  ))}
                </div>
              </div>
            </Fragment>
          </div>

          {/* Right: Image */}
          <div className="flex-1 flex flex-col gap-4">
            <div className="img-container flex-1" style={{ minHeight: 300 }}>
              <img src="/assets/images/الفرد_01_آية_فاروق.jpeg" alt="ماكينة CNC - آية فاروق" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 right-4 flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold"
                style={{ background: 'rgba(0,0,0,0.7)', color: 'var(--accent)', backdropFilter: 'blur(8px)' }}>
                توضيح مبدأ عمل CNC
              </div>
            </div>
          </div>
        </div>

        <div className="slide-footer">
          <span>جامعة سوهاج — كلية التكنولوجيا والتعليم</span>
          <span>PCB CNC Milling Machine</span>
        </div>
      </div>
    </div>
  );
}

// ═══════ SLIDE 2: Why this project? ═══════
export function Slide_02_WhyProject({ slideIndex: _si }: { slideIndex: number }) {
  useFragments(3);
  return (
    <div className="slide-viewport">
      <div className="bg-grid" />
      <div className="section-number">02</div>
      <div className="slide-content">
        <div className="slide-header">
          <div className="slide-title-text">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'var(--accent-glow)', color: 'var(--accent)' }}>
              <ArrowLeftRight size={22} />
            </div>
            لماذا اخترنا <span className="accent">هذا المشروع؟</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="slide-category">المقدمة</span>
            <div className="presenter-badge"><span className="badge-dot" /><span>مها صبري</span></div>
          </div>
        </div>

        <div className="flex gap-8 flex-1">
          <div className="flex-1 flex flex-col gap-4">
            <Fragment index={0}>
              <div className="flex flex-col gap-4">
                {[
                  { title: 'الميكانيكا', items: ['تصميم هيكل ثلاثي المحاور', 'اختيار البراغي الكروية والموجهات', 'ضبط المغزل (Spindle)'], icon: '⚙️', color: 'var(--warning)', bgColor: 'rgba(245,158,11,0.08)' },
                  { title: 'الإلكترونيات', items: ['لوحة تحكم MKS DLC32', 'مشغلات المحركات (Drivers)'], icon: '🔌', color: 'var(--accent)', bgColor: 'rgba(99,102,241,0.08)' },
                  { title: 'البرمجة', items: ['برنامج GRBL للتحكم', 'KiCad للتصميم', 'FlatCAM للـ G-Code'], icon: '💻', color: 'var(--success)', bgColor: 'rgba(34,197,94,0.08)' },
                ].map((pillar, i) => (
                  <motion.div key={i} className="rounded-xl p-4 flex gap-4 items-center"
                    style={{ background: pillar.bgColor, border: `1px solid ${pillar.color}30` }}
                    initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.15 }}
                    whileHover={{ scale: 1.02 }}>
                    <div className="text-4xl px-2">{pillar.icon}</div>
                    <div className="flex-1">
                      <h4 className="text-xl font-bold" style={{ color: pillar.color }}>{pillar.title}</h4>
                      <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>{pillar.items.join(' — ')}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Fragment>

            <Fragment index={1}>
              <div className="glass-card flex items-center gap-4" style={{ padding: '16px 24px' }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl" style={{ background: 'var(--accent-glow)', color: 'var(--accent)' }}>🎯</div>
                <div>
                  <h4 className="font-bold text-lg" style={{ color: 'var(--text-primary)' }}>مشروع عملي ومربح — تجربة هندسية شاملة</h4>
                </div>
              </div>
            </Fragment>
          </div>

          <Fragment index={2} className="flex-1">
            <div className="img-container flex-1 h-full" style={{ minHeight: 300 }}>
              <img src="/assets/images/الفرد_02_مها_صبري.jpeg" alt="مها صبري" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 right-4 flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold"
                style={{ background: 'rgba(0,0,0,0.7)', color: 'var(--accent)', backdropFilter: 'blur(8px)' }}>
                خبرة هندسية متكاملة
              </div>
            </div>
          </Fragment>
        </div>

        <div className="slide-footer">
          <span>جامعة سوهاج — كلية التكنولوجيا والتعليم</span>
          <span>PCB CNC Milling Machine</span>
        </div>
      </div>
    </div>
  );
}
