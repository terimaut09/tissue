import React from 'react';
import { ProductSVG } from './ProductSVG';
import { Sparkles, Trophy, ChevronLeft } from 'lucide-react';
import { CategoryCardProps } from '../types';

const CATEGORY_DATA: CategoryCardProps[] = [
  {
    id: 'facial',
    title: 'مناديل الوجه الفاخرة',
    description: 'المصنفة رقم #1 للعناية بالبشرة فائقة الحساسية. قطع منسوجة بنعومة مذهلة مع خلاصة زبدة الشيا الملطفة طبيعياً.',
    badge: 'اختيار النخبة',
    softness: 'فائق النعومة السيادية (5/5)',
    absorbency: 'أمثل وناعم (4/5)',
    composition: 'ألياف بكر نقي 100% غني باللوشن المهدئ',
    svgType: 'box',
    isPopular: true
  },
  {
    id: 'toilet',
    title: 'رولات مناديل الحمام',
    description: 'رولات حمام مبطنة عالية الكثافة فائقة السمك مصممة للذوبان الذكي والسريع في شبكات الصرف خالية تماماً من الغبار الورقي.',
    badge: 'العناية الكلاسيكية',
    softness: 'وسادة السحاب (5/5)',
    absorbency: 'كثافة فائقة (5/5)',
    composition: 'مزيج طبيعي متحلل صديق للصرف الصحي',
    svgType: 'toilet-role'
  },
  {
    id: 'kitchen',
    title: 'مناشف المطبخ الجبارة',
    description: 'شبكة جيوب الوافل العميقة الحاصلة على براءة ابتكار، تسحب 10 أضعاف وزنها من السوائل مع تماسك خارق عند البلل والتنظيف.',
    badge: 'تنظيف احترافي',
    softness: 'قياسي متين (3/5)',
    absorbency: 'امتصاص لا يضاهى (5/5)',
    composition: 'شبكة نسيج الوافل المتينة والصلبة',
    svgType: 'kitchen-roll'
  },
  {
    id: 'napkins',
    title: 'مناديل السفرة والضيافة',
    description: 'مناديل مائدة فاخرة سميكة للغاية بنقوش بارزة أنيقة عند الحواف. تدعم تنظيم طيات هندسية فخمة لتقديم مأدبة لائقة بضيوفك.',
    badge: 'ضيافة النخبة والولائم',
    softness: 'ملمس الكتان المخملي (4/5)',
    absorbency: 'حبس مكثف للبقع (4/5)',
    composition: 'لب خشب طبيعي مضغوط بنقوش متموجة بارزة',
    svgType: 'napkins'
  }
];

export const CategoryCards: React.FC = () => {
  return (
    <section 
      id="categories" 
      className="relative py-24 px-6 md:px-12 bg-gradient-to-b from-white via-indigo-50/20 to-white overflow-hidden"
    >
      {/* Background Soft Gradients */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-cyan-100/30 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-[450px] h-[450px] rounded-full bg-emerald-50/20 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Editorial Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-reverse space-x-1.5 bg-slate-100 p-1 px-3 rounded-full mb-4">
            <span className="w-2 h-2 rounded-full bg-cyan-500 animate-ping" />
            <span className="text-[10px] font-sans font-bold tracking-widest text-slate-500 uppercase">
              الفئات المتميزة والمنتجات الفاخرة
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl font-sans font-black tracking-tight text-slate-900 leading-none mb-4">
            عناية متكاملة تناسب <span className="font-serif italic font-light text-slate-400">كل</span> مناسبة
          </h2>

          <p className="text-sm md:text-md text-slate-500 leading-relaxed font-semibold">
            سواء أكان ذلك من أجل مكاتب العمل الفخمة، أو طاولات طعام الضيافة الراقية، أو لـحمامات منزلك، مجموعاتنا الحصرية توفر النقاء المطلق والنظافة الفائقة بأقصى لمسة ناعمة.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {CATEGORY_DATA.map((cat) => (
            <div
              key={cat.id}
              className="group relative rounded-3xl p-6 glass-panel transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-sky-100/60 flex flex-col justify-between border border-slate-200/40 hover:border-slate-300"
            >
              {/* Highlight Badge */}
              <div className="flex justify-between items-center mb-6">
                <span className="text-[9px] font-sans font-bold tracking-widest text-cyan-600 bg-cyan-50 border border-cyan-100 px-2.5 py-1 rounded-full uppercase">
                  {cat.badge}
                </span>

                {cat.isPopular && (
                  <span className="inline-flex items-center space-x-reverse space-x-1 text-[9px] font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-sm">
                    <Trophy className="w-2.5 h-2.5 text-emerald-500" />
                    <span>الأكثر طلباً ومبيعاً</span>
                  </span>
                )}
              </div>

              {/* Product SVG Graphic in a beautiful mini showcase platform */}
              <div className="w-full h-44 bg-slate-50/50 rounded-2xl p-4 flex items-center justify-center relative overflow-hidden mb-6 border border-slate-100 group-hover:bg-sky-50/40 transition-all duration-500">
                {/* Embedded shadow glow */}
                <div className="absolute w-24 h-4 bg-slate-200 blur-md rounded-full bottom-3 left-1/2 transform -translate-x-1/2 opacity-60 group-hover:scale-110 group-hover:opacity-100 transition-all duration-500" />
                
                <ProductSVG 
                  type={cat.svgType} 
                  className="w-36 h-36 object-contain transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 ease-out" 
                />
              </div>

              {/* Text content details */}
              <div className="mb-6 flex-1">
                <h3 className="font-sans font-bold text-lg text-slate-800 mb-2 group-hover:text-slate-950 transition-colors">
                  {cat.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-4 min-h-[48px]">
                  {cat.description}
                </p>

                {/* Micro Features tags */}
                <div className="space-y-1.5 pt-4 border-t border-slate-200/40 text-[11px] font-semibold text-slate-600">
                  <div className="flex justify-between">
                    <span className="text-slate-400">عامل النعومة:</span>
                    <span>{cat.softness}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">معدل الامتصاص الذكي:</span>
                    <span>{cat.absorbency}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">تركيبة الألياف:</span>
                    <span className="truncate max-w-[120px]" title={cat.composition}>{cat.composition}</span>
                  </div>
                </div>
              </div>

              {/* Interaction button aesthetic */}
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('footer-cta');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full py-3 bg-slate-50 text-slate-700 font-bold text-xs border border-slate-200/50 rounded-xl group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900 transition-all duration-300 inline-flex items-center justify-center space-x-reverse space-x-1 active:scale-95"
              >
                <span>تخصيص وطلب هذه الفئة</span>
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Brand guarantee banner */}
        <div className="mt-16 p-6 rounded-3xl bg-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-6 border border-slate-800 shadow-md">
          <div className="flex items-center space-x-reverse space-x-4">
            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-sky-400 shrink-0">
              <Sparkles className="w-5 h-5 animate-spin" />
            </div>
            <div>
              <p className="font-bold text-sm tracking-wide">معتمدة بالكامل من مجلس رعاية الغابات الدولي FSC® Forest Stewardship</p>
              <p className="text-xs text-slate-400">نستخلص ألياف السليلوز النقي من غابات تدار بمسؤولية بيئية حريصة تضمن استدامة الطبيعة ونشأة الكائنات الحية.</p>
            </div>
          </div>
          <div>
            <span className="px-4 py-2 border border-slate-700 bg-slate-800/80 rounded-full text-xs font-mono text-emerald-300">
              لب بيئي أصيل خاضع للمطالبة
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
