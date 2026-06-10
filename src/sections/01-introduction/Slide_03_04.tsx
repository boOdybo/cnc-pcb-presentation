import { motion } from 'framer-motion';
import { Target, GitBranch } from 'lucide-react';
import { Fragment } from '../../components/Fragment';
import { useFragments } from '../../core/FragmentContext';

// ═══════ SLIDE 3: Objectives ═══════
export function Slide_03_Objectives({ slideIndex: _si }: { slideIndex: number }) {
  useFragments(3);
  return (
    <div className="slide-viewport">
      <div className="bg-grid" />
      <div className="section-number">03</div>
      <div className="slide-content">
        <div className="slide-header">
          <div className="slide-title-text">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'var(--accent-glow)', color: 'var(--accent)' }}><Target size={22} /></div>
            الأهداف العامة <span className="accent">ومنهجية التطوير</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="slide-category">المقدمة</span>
            <div className="presenter-badge"><span className="badge-dot" /><span>ميرنا رجا</span></div>
          </div>
        </div>

        <div className="flex gap-8 flex-1">
          <div className="flex-1 flex flex-col gap-3">
            <Fragment index={0}>
              <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--accent)' }}>أهداف المشروع</h3>
            </Fragment>
            <Fragment index={1}>
              <div className="flex flex-col gap-3">
                {[
                  'تصنيع لوحات PCB بدقة ±0.1mm بعملية فيزيائية نظيفة',
                  'تقليل زمن النمذجة الأولية من أسابيع إلى دقائق',
                  'الاستغناء عن الأحماض الكيميائية الخطرة',
                  'تطبيق مفاهيم التحكم الرقمي CNC عملياً',
                  'بناء منصة قابلة للتطوير (ليزر، طباعة ثلاثية)',
                ].map((obj, i) => (
                  <motion.div key={i} className="flex items-start gap-4 p-4 rounded-lg glass-card" style={{ padding: '16px 20px' }}
                    initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.1 }}
                    whileHover={{ x: 5, borderColor: 'var(--accent)' }}>
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center font-bold flex-shrink-0 text-sm"
                      style={{ background: 'var(--accent)', color: 'white' }}>{i + 1}</span>
                    <span className="font-semibold text-base" style={{ color: 'var(--text-secondary)' }}>{obj}</span>
                  </motion.div>
                ))}
              </div>
            </Fragment>
          </div>

          <Fragment index={2} className="flex-1">
            <div className="img-container h-full" style={{ minHeight: 300 }}>
              <img src="/assets/images/الفرد_03_ميرنا_رجا.jpeg" alt="ميرنا رجا" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-xl text-xs font-bold"
                style={{ background: 'rgba(0,0,0,0.7)', color: 'var(--accent)' }}>منهجية البحث والتطوير</div>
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

// ═══════ SLIDE 4: Uses & Historical Context ═══════
export function Slide_04_UsesHistory({ slideIndex: _si }: { slideIndex: number }) {
  useFragments(2);
  return (
    <div className="slide-viewport">
      <div className="bg-grid" />
      <div className="section-number">04</div>
      <div className="slide-content">
        <div className="slide-header">
          <div className="slide-title-text">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'var(--accent-glow)', color: 'var(--accent)' }}><GitBranch size={22} /></div>
            مراحل تطور التصنيع <span className="accent">والمستقبل</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="slide-category">المقدمة</span>
            <div className="presenter-badge"><span className="badge-dot" /><span>نور الهدى</span></div>
          </div>
        </div>

        <div className="flex gap-8 flex-1">
          <Fragment index={0} className="flex-1">
            <div className="flex flex-col gap-5 justify-center h-full">
              {[
                { year: 'الماضي', title: 'الطرق الكيميائية واليدوية', desc: 'بطيئة، غير دقيقة، وخطرة بيئياً وصحياً', color: 'var(--danger)' },
                { year: 'الحاضر', title: 'تكنولوجيا الـ CNC', desc: 'دقة عالية، سرعة، أمان، وتحكم رقمي كامل (مشروعنا)', color: 'var(--accent)' },
                { year: 'المستقبل', title: 'التصنيع الذكي (Smart CNC)', desc: 'دمج الذكاء الاصطناعي لاكتشاف الأخطاء وتعديل المسارات تلقائياً', color: 'var(--success)' },
              ].map((item, i) => (
                <motion.div key={i} className="flex items-center gap-4 p-5 rounded-xl"
                  style={{ background: 'var(--bg-glass)', borderRight: `4px solid ${item.color}`, border: '1px solid var(--border)', borderRightWidth: 4, borderRightColor: item.color }}
                  initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.2 }} whileHover={{ scale: 1.02 }}>
                  <div className="w-16 h-16 rounded-full flex flex-col items-center justify-center font-bold text-sm shadow-lg flex-shrink-0"
                    style={{ background: item.color, color: 'white' }}>{item.year}</div>
                  <div>
                    <h4 className="font-bold text-xl mb-1" style={{ color: 'var(--text-primary)' }}>{item.title}</h4>
                    <p className="text-base" style={{ color: 'var(--text-secondary)' }}>{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </Fragment>

          <Fragment index={1} className="flex-1">
            <div className="img-container h-full" style={{ minHeight: 300 }}>
              <img src="/assets/images/الفرد_04_نور_الهدى.jpeg" alt="نور الهدى" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-xl text-xs font-bold"
                style={{ background: 'rgba(0,0,0,0.7)', color: 'var(--accent)' }}>تطور طرق تصنيع PCB</div>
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
