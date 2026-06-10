import { motion } from 'framer-motion';
import { InteractiveImage } from '../../components/InteractiveImage';
import { Trophy, Rocket, Heart, Star, CheckCircle } from 'lucide-react';
import SlideLayout from '../../components/SlideLayout';
import { BulletCard } from '../../components/InteractiveComponents';

/* الفرد 31: يوستينا — النتائج والخاتمة */
export function Slide_31a_Results({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="conclusion" presenterName="يوستينا"
      title="النتائج النهائية" titleAccent="— ماذا أنجزنا؟"
      category="الخاتمة" icon={<Trophy size={24} />}>
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<CheckCircle size={22} />} title="الأهداف المحققة" border="gold" delay={0.1}>
            <p className="text-lg leading-relaxed">
              تصميم وبناء ماكينة CNC مكتبية قادرة على حفر لوحات PCB بدقة ±0.1mm
              بتكلفة منخفضة مقارنة بالماكينات التجارية.
              الماكينة تعمل بنظام GRBL مفتوح المصدر وتدعم WiFi والتشغيل عن بُعد.
            </p>
          </BulletCard>
          <motion.div className="grid grid-cols-2 gap-4"
            initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            {[
              { icon: '✅', label: 'حفر مسارات PCB', status: 'تم بنجاح', color: 'var(--success)' },
              { icon: '✅', label: 'ثقوب المكونات', status: 'تم بنجاح', color: 'var(--success)' },
              { icon: '✅', label: 'قص حدود اللوحة', status: 'تم بنجاح', color: 'var(--success)' },
              { icon: '✅', label: 'تشغيل لاسلكي (WiFi)', status: 'تم بنجاح', color: 'var(--success)' },
              { icon: '📊', label: 'الدقة المحققة', status: '±0.1mm', color: 'var(--accent)' },
              { icon: '💰', label: 'التكلفة الإجمالية', status: '~3,000 جنيه', color: 'var(--accent)' },
            ].map((r, i) => (
              <div key={i} className="p-3 rounded-xl flex items-center gap-3"
                style={{ background: 'var(--bg-glass)', border: '1px solid var(--border)' }}>
                <span className="text-xl">{r.icon}</span>
                <div>
                  <div className="text-sm" style={{ color: 'var(--text-muted)' }}>{r.label}</div>
                  <div className="text-base font-bold" style={{ color: r.color }}>{r.status}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex-1 min-h-[300px]">
            <InteractiveImage 
              src="/assets/images/الفرد_31_يوستينا.jpeg" 
              alt="يوستينا" 
              caption="شرح يوستينا"
            />
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}

export function Slide_31b_FuturePlan({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="conclusion" presenterName="يوستينا"
      title="خطة التطوير" titleAccent="— Smart CNC Machine"
      category="الخاتمة" icon={<Rocket size={24} />}>
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<Rocket size={22} />} title="الرؤية المستقبلية" border="gold" delay={0.1}>
            <p className="text-lg leading-relaxed">
              تحويل الماكينة من CNC تقليدية إلى Smart CNC Machine
              مع ذكاء اصطناعي يحسّن جودة الحفر تلقائياً ونظام مراقبة
              بالكاميرا يكتشف الأخطاء لحظياً.
            </p>
          </BulletCard>
          <motion.div className="flex flex-col gap-3"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            {[
              { icon: '🤖', feature: 'ذكاء اصطناعي لتحسين إعدادات الحفر', timeline: 'المرحلة 1' },
              { icon: '📷', feature: 'كاميرا لمراقبة جودة الحفر لحظياً', timeline: 'المرحلة 1' },
              { icon: '🔄', feature: 'تغيير تلقائي للبنط (Auto Tool Changer)', timeline: 'المرحلة 2' },
              { icon: '📱', feature: 'تطبيق موبايل للتحكم عن بُعد', timeline: 'المرحلة 2' },
              { icon: '☁️', feature: 'تخزين سحابي للتصميمات والإعدادات', timeline: 'المرحلة 3' },
              { icon: '🏭', feature: 'دعم إنتاج متعدد اللوحات (Batch)', timeline: 'المرحلة 3' },
            ].map((item, i) => (
              <motion.div key={i} className="flex items-center gap-4 p-3 rounded-lg"
                style={{ background: 'var(--bg-glass)', border: '1px solid var(--border)' }}
                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + i * 0.08 }}>
                <span className="text-xl">{item.icon}</span>
                <span className="flex-1 text-base" style={{ color: 'var(--text-secondary)' }}>{item.feature}</span>
                <span className="text-sm px-3 py-1 rounded-full"
                  style={{ background: 'var(--accent-glow)', color: 'var(--accent)' }}>{item.timeline}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
        <div className="flex-1 min-h-[300px]">
          <InteractiveImage 
            src="/assets/images/الفرد_31_يوستينا.jpeg" 
            alt="يوستينا" 
            caption="شرح يوستينا"
          />
        </div>
      </div>
    </SlideLayout>
  );
}

/* شريحة الشكر والتقدير */
export function Slide_Thanks({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="conclusion" presenterName="فريق العمل"
      title="" category="" icon={<Heart size={24} />}>
      <div className="flex-1 flex flex-col items-center justify-center gap-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: 'spring' }}>
          <div className="flex items-center justify-center gap-3 mb-4">
            <Star size={32} style={{ color: 'var(--accent)' }} />
            <Heart size={32} style={{ color: 'var(--danger)' }} />
            <Star size={32} style={{ color: 'var(--accent)' }} />
          </div>
          <h2 className="text-5xl font-black font-cairo mb-4" style={{ color: 'var(--accent)' }}>
            شكراً لحسن استماعكم
          </h2>
          <p className="text-2xl mb-2" style={{ color: 'var(--text-secondary)' }}>
            مشروع تخرج — ماكينة CNC لحفر ونقش الدوائر المطبوعة
          </p>
          <p className="text-lg" style={{ color: 'var(--text-muted)' }}>
            قسم هندسة الإلكترونيات والاتصالات
          </p>
        </motion.div>

        <motion.div className="grid grid-cols-2 gap-6 max-w-lg"
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <div className="p-4 rounded-xl text-center"
            style={{ background: 'var(--bg-glass)', border: '1px solid var(--border)' }}>
            <div className="text-sm mb-1" style={{ color: 'var(--text-muted)' }}>تحت إشراف</div>
            <div className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>د. [اسم المشرف]</div>
            <div className="text-sm" style={{ color: 'var(--text-muted)' }}>[اللقب]</div>
          </div>
          <div className="p-4 rounded-xl text-center"
            style={{ background: 'var(--bg-glass)', border: '1px solid var(--border)' }}>
            <div className="text-sm mb-1" style={{ color: 'var(--text-muted)' }}>فريق العمل</div>
            <div className="text-lg font-bold" style={{ color: 'var(--accent)' }}>31 عضواً</div>
            <div className="text-sm" style={{ color: 'var(--text-muted)' }}>دفعة 2025/2026</div>
          </div>
        </motion.div>

        <motion.div className="flex gap-6 mt-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
          <div className="img-placeholder w-24 h-24 rounded-2xl">
            <span className="text-xs">شعار الجامعة</span>
          </div>
          <div className="img-placeholder w-24 h-24 rounded-2xl">
            <span className="text-xs">شعار الكلية</span>
          </div>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
