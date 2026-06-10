import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { Fragment } from '../../components/Fragment';
import { useFragments } from '../../core/FragmentContext';

export function Slide_05_ProsCons({ slideIndex: _si }: { slideIndex: number }) {
  useFragments(3);

  const pros = [
    { text: 'دقة عالية — ±0.1mm', detail: 'تكرارية ممتازة لنفس التصميم' },
    { text: 'متعددة الاستخدامات', detail: 'PCB، خشب، أكريليك، نحاس خفيف' },
    { text: 'بيئة عمل نظيفة وآمنة', detail: 'لا أحماض ولا كيماويات خطرة' },
    { text: 'قابلة للتعديل والتطوير', detail: 'مفتوحة المصدر — يمكن إضافة ليزر أو كاميرا' },
  ];

  const cons = [
    { text: 'منطقة عمل محدودة', detail: '180×300mm — غير مناسبة للوحات الكبيرة' },
    { text: 'مستوى ضوضاء مرتفع', detail: 'تحتاج شفاط تراب لإزالة الرايش' },
    { text: 'استهلاك البنط', detail: 'البنطة تتكسر عند ضبط السرعة بشكل خاطئ' },
    { text: 'تحتاج خبرة بسيطة', detail: 'معرفة بالبرمجة وإعدادات التشغيل' },
  ];

  return (
    <div className="slide-viewport">
      <div className="bg-grid" />
      <div className="section-number">05</div>
      <div className="slide-content">
        <div className="slide-header">
          <div className="slide-title-text">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'var(--accent-glow)', color: 'var(--accent)' }}><Award size={22} /></div>
            تقييم الماكينة: <span className="accent">المميزات والقيود</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="slide-category">المقدمة</span>
            <div className="presenter-badge"><span className="badge-dot" /><span>ميرنا شريف</span></div>
          </div>
        </div>

        <div className="flex gap-6 flex-1">
          {/* Pros */}
          <Fragment index={0} className="flex-1">
            <motion.div className="rounded-xl p-5 flex flex-col gap-3 h-full"
              style={{ background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.25)' }}
              initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
              <h4 className="text-lg font-bold flex items-center gap-2" style={{ color: 'var(--success)' }}>
                <span className="w-8 h-8 rounded-lg flex items-center justify-center text-sm" style={{ background: 'rgba(34,197,94,0.2)' }}>✓</span>
                المميزات
              </h4>
              {pros.map((item, i) => (
                <motion.div key={i} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.1 }}>
                  <span className="mt-1 text-xs" style={{ color: 'var(--success)' }}>●</span>
                  <div>
                    <span className="font-semibold">{item.text}</span>
                    <span className="block text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{item.detail}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </Fragment>

          {/* Cons */}
          <Fragment index={1} className="flex-1">
            <motion.div className="rounded-xl p-5 flex flex-col gap-3 h-full"
              style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.2)' }}
              initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
              <h4 className="text-lg font-bold flex items-center gap-2" style={{ color: 'var(--danger)' }}>
                <span className="w-8 h-8 rounded-lg flex items-center justify-center text-sm" style={{ background: 'rgba(239,68,68,0.15)' }}>✗</span>
                القيود
              </h4>
              {cons.map((item, i) => (
                <motion.div key={i} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.1 }}>
                  <span className="mt-1 text-xs" style={{ color: 'var(--danger)' }}>●</span>
                  <div>
                    <span className="font-semibold">{item.text}</span>
                    <span className="block text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{item.detail}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </Fragment>

          {/* Image */}
          <Fragment index={2} className="flex-1">
            <div className="img-container h-full" style={{ minHeight: 300 }}>
              <img src="/assets/images/الفرد_05_ميرنا_شريف.jpeg" alt="ميرنا شريف" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-xl text-xs font-bold"
                style={{ background: 'rgba(0,0,0,0.7)', color: 'var(--accent)' }}>تقييم الماكينة</div>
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
