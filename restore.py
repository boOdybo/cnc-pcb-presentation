import codecs

d14a = """
export function Slide_14a_KiCad_Intro({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="design" presenterName="مروة عبد العال" title="KiCad Introduction" titleAccent="" category="التصميم" icon={<Layers size={24} />}>
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<Layers size={22} />} title="لماذا KiCad؟" border="gold">
            <p className="text-lg">برنامج مفتوح المصدر وقوي جداً لتصميم الدوائر الإلكترونية.</p>
          </BulletCard>
        </div>
        <div className="flex-1 min-h-[300px]">
          <InteractiveImage src="/assets/images/الفرد_14_محمود_رجب.jpeg" alt="محمود رجب" caption="شرح" />
        </div>
      </div>
    </SlideLayout>
  );
}
"""

d15a = """
export function Slide_15a_PCB_Layout({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="design" presenterName="منار محمد" title="PCB Layout" titleAccent="" category="التصميم" icon={<Layers size={24} />}>
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<Layers size={22} />} title="التصميم" border="blue">
            <p className="text-lg">تصميم المسارات وتوزيع المكونات.</p>
          </BulletCard>
        </div>
        <div className="flex-1 min-h-[300px]">
          <InteractiveImage src="/assets/images/الفرد_15_منار_محمد.jpeg" alt="منار محمد" caption="شرح" />
        </div>
      </div>
    </SlideLayout>
  );
}
"""
with codecs.open('src/sections/04-design/Slides_13_14_15_Design.tsx', 'a', 'utf-8') as f: f.write(d14a + d15a)

p17a = """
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
"""
p19a = """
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
"""
p20a = """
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
"""
with codecs.open('src/sections/05-preparation/Slides_16_to_20_Prep.tsx', 'a', 'utf-8') as f: f.write(p17a + p19a + p20a)

o22a = """
export function Slide_22a_Workholding_Methods({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="operation" presenterName="ندى سعيد" title="Workholding Methods" titleAccent="" category="التشغيل" icon={<Layers size={24} />}>
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<Layers size={22} />} title="Workholding" border="gold">
            <p className="text-lg">تثبيت اللوحة النحاسية.</p>
          </BulletCard>
        </div>
        <div className="flex-1 min-h-[300px]">
          <InteractiveImage src="/assets/images/الفرد_22_ندى_سعيد.jpeg" alt="ندى سعيد" caption="شرح" />
        </div>
      </div>
    </SlideLayout>
  );
}
"""
o23b = """
export function Slide_23b_Bits_Selection({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="operation" presenterName="مريم حسن" title="Bits Selection" titleAccent="" category="التشغيل" icon={<Layers size={24} />}>
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<Layers size={22} />} title="اختيار البنطة" border="blue">
            <p className="text-lg">اختيار البنطة المناسبة لكل عملية.</p>
          </BulletCard>
        </div>
        <div className="flex-1 min-h-[300px]">
          <InteractiveImage src="/assets/images/الفرد_23_مريم_حسن.jpeg" alt="مريم حسن" caption="شرح" />
        </div>
      </div>
    </SlideLayout>
  );
}
"""
o25b = """
export function Slide_25b_FullCycle_Safety({ slideIndex }: { slideIndex: number }) {
  return (
    <SlideLayout slideIndex={slideIndex} sectionId="operation" presenterName="ضحى حسن" title="Safety" titleAccent="" category="التشغيل" icon={<Layers size={24} />}>
      <div className="layout-2col flex-1">
        <div className="flex flex-col gap-5">
          <BulletCard icon={<Layers size={22} />} title="السلامة" border="green">
            <p className="text-lg">قواعد السلامة أثناء التشغيل.</p>
          </BulletCard>
        </div>
        <div className="flex-1 min-h-[300px]">
          <InteractiveImage src="/assets/images/الفرد_25_ضحى_حسن.jpeg" alt="ضحى حسن" caption="شرح" />
        </div>
      </div>
    </SlideLayout>
  );
}
"""
with codecs.open('src/sections/06-operation/Slides_21_to_25_Operation.tsx', 'a', 'utf-8') as f: f.write(o22a + o23b + o25b)
