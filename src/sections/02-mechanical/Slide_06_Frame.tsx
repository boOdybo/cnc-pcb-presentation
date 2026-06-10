import { motion } from 'framer-motion';
import { Box, Shield, Cog } from 'lucide-react';
import { Fragment } from '../../components/Fragment';
import { useFragments } from '../../core/FragmentContext';
import { useState } from 'react';

// ═══════ SLIDE 06a: Frame Overview ═══════
export function Slide_06a_Frame_Overview({ slideIndex: _si }: { slideIndex: number }) {
  useFragments(3);
  return (
    <div className="slide-viewport">
      <div className="bg-grid" />
      <div className="section-number">06</div>
      <div className="slide-content">
        <div className="slide-header">
          <div className="slide-title-text">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'var(--accent-glow)', color: 'var(--accent)' }}><Box size={22} /></div>
            الهيكل الميكانيكي <span className="accent">(Frame)</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="slide-category">الأجزاء الميكانيكية</span>
            <div className="presenter-badge"><span className="badge-dot" /><span>مروة</span></div>
          </div>
        </div>

        <div className="flex gap-8 flex-1">
          <div className="flex-1 flex flex-col gap-4">
            <Fragment index={0}>
              <div className="bullet-card border-gold">
                <div className="flex items-center gap-3 mb-3">
                  <span style={{ color: 'var(--warning)', fontSize: '1.2rem' }}><Box size={22} /></span>
                  <h4 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>ما هو الهيكل؟</h4>
                </div>
                <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  الهيكل هو البنية الحاملة الرئيسية للماكينة — يوفر الصلابة والاستقرار اللازمين لضمان دقة الحركة أثناء عمليات الحفر والنقش.
                </p>
              </div>
            </Fragment>

            <Fragment index={1}>
              <div className="bullet-card border-blue">
                <div className="flex items-center gap-3 mb-3">
                  <span style={{ color: 'var(--accent)', fontSize: '1.2rem' }}><Shield size={22} /></span>
                  <h4 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>لماذا اخترنا الألومنيوم؟</h4>
                </div>
                <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  الألومنيوم يجمع بين الخفة والصلابة — نسبة القوة إلى الوزن ممتازة، مع سهولة التشغيل والتشكيل ومقاومة عالية للتآكل.
                </p>
              </div>
            </Fragment>

            <Fragment index={2}>
              <div className="glass-card" style={{ padding: '16px 24px' }}>
                <h4 className="text-lg font-bold mb-3" style={{ color: 'var(--accent)' }}>📐 أبعاد الهيكل</h4>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'الطول (X)', value: '400mm' },
                    { label: 'العرض (Y)', value: '300mm' },
                    { label: 'الارتفاع (Z)', value: '120mm' },
                  ].map((dim, i) => (
                    <motion.div key={i} className="text-center p-3 rounded-lg" style={{ background: 'var(--bg-glass)', border: '1px solid var(--border)' }}
                      initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 + i * 0.1 }}>
                      <div className="text-2xl font-black" style={{ color: 'var(--accent)' }}>{dim.value}</div>
                      <div className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>{dim.label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Fragment>
          </div>

          <div className="flex-1 flex flex-col gap-4">
            <div className="img-container flex-1" style={{ minHeight: 300 }}>
              <img src="/assets/images/الفرد_06_مروة.jpeg" alt="الهيكل الميكانيكي" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: '🔩', label: 'المادة', value: 'ألومنيوم مقسّى' },
                { icon: '⚖️', label: 'الوزن', value: '~8 كجم' },
                { icon: '🎯', label: 'الدقة', value: '±0.1mm' },
                { icon: '🔧', label: 'التجميع', value: 'براغي + صواميل T' },
              ].map((spec, i) => (
                <div key={i} className="p-3 rounded-lg text-center glass-card" style={{ padding: '12px' }}>
                  <div className="text-xl mb-1">{spec.icon}</div>
                  <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{spec.label}</div>
                  <div className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{spec.value}</div>
                </div>
              ))}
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

// ═══════ SLIDE 06b: Frame Components (Interactive) ═══════
export function Slide_06b_Frame_Components({ slideIndex: _si }: { slideIndex: number }) {
  const [selectedPart, setSelectedPart] = useState(0);
  useFragments(2);

  const parts = [
    { name: 'قاعدة الألومنيوم', desc: 'اللوحة السفلية التي تحمل كل مكونات الماكينة. مصنوعة من ألومنيوم مقوّى بسمك 8mm.', specs: ['سمك 8mm', 'ألومنيوم 6061-T6', 'سطح مستوي ±0.05mm'], color: 'var(--accent)' },
    { name: 'الأعمدة الرأسية', desc: 'أعمدة ألومنيوم تربط القاعدة بالجسر العلوي. توفر الارتفاع اللازم لحركة Z.', specs: ['عدد 4 أعمدة', 'مقطع 40×40mm', 'تثبيت بزوايا معدنية'], color: 'var(--warning)' },
    { name: 'الجسر العلوي (Gantry)', desc: 'يحمل المحور Y والمغزل. يتحرك على المحور X عبر الموجهات الخطية.', specs: ['ألومنيوم مقطع عريض', 'يحمل المغزل', 'وزن ~1.2 كجم'], color: 'var(--success)' },
    { name: 'نظام التثبيت', desc: 'صواميل T-Slot وبراغي Allen تربط جميع الأجزاء. تسمح بالفك والضبط بسهولة.', specs: ['صواميل T-Slot M5', 'براغي Allen 4mm', 'إمكانية الضبط بدقة'], color: 'var(--danger)' },
  ];

  return (
    <div className="slide-viewport">
      <div className="bg-grid" />
      <div className="section-number">🔧</div>
      <div className="slide-content">
        <div className="slide-header">
          <div className="slide-title-text">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'var(--accent-glow)', color: 'var(--accent)' }}><Cog size={22} /></div>
            مكونات الهيكل <span className="accent">— اضغط لاستكشاف كل جزء</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="slide-category">الأجزاء الميكانيكية</span>
            <div className="presenter-badge"><span className="badge-dot" /><span>مروة</span></div>
          </div>
        </div>

        <div className="flex-1 flex gap-6">
          <Fragment index={0} className="flex flex-col gap-3" style={{ width: 260 }}>
            {parts.map((part, i) => (
              <motion.button key={i} onClick={() => setSelectedPart(i)}
                className="p-4 rounded-xl text-right transition-all"
                style={{ background: i === selectedPart ? part.color + '18' : 'var(--bg-glass)', border: `2px solid ${i === selectedPart ? part.color : 'var(--border)'}` }}
                initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.1 }}
                whileHover={{ scale: 1.02 }}>
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold"
                    style={{ background: part.color + '25', color: part.color }}>{i + 1}</span>
                  <span className="text-base font-bold" style={{ color: i === selectedPart ? part.color : 'var(--text-primary)' }}>{part.name}</span>
                </div>
              </motion.button>
            ))}
          </Fragment>

          <Fragment index={1} className="flex-1">
            <motion.div key={selectedPart} className="flex-1 rounded-2xl p-8 flex flex-col gap-5 h-full"
              style={{ background: parts[selectedPart].color + '08', border: `1px solid ${parts[selectedPart].color}30` }}
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
              <div className="flex items-center gap-4">
                <span className="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold"
                  style={{ background: parts[selectedPart].color + '25', color: parts[selectedPart].color }}>{selectedPart + 1}</span>
                <h3 className="text-2xl font-bold" style={{ color: parts[selectedPart].color }}>{parts[selectedPart].name}</h3>
              </div>
              <p className="text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{parts[selectedPart].desc}</p>
              <div className="flex flex-col gap-2">
                <h4 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>المواصفات الفنية:</h4>
                {parts[selectedPart].specs.map((spec, j) => (
                  <motion.div key={j} className="flex items-center gap-3 text-base" style={{ color: 'var(--text-secondary)' }}
                    initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + j * 0.1 }}>
                    <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: parts[selectedPart].color }} />
                    {spec}
                  </motion.div>
                ))}
              </div>
            </motion.div>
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
