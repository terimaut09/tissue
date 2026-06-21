import React, { useRef, useState } from 'react';
import { Home, Coffee, Briefcase, Hotel, UtensilsCrossed, ArrowRight, ArrowLeft } from 'lucide-react';
import { LifestyleItem } from '../types';

const LIFESTYLE_SCENARIOS: (LifestyleItem & {
  icon: React.ComponentType<any>;
  themeColor: string; // Tailwind gradient block
  badgeColor: string;
  imageAlt: string;
})[] = [
  {
    id: 'bathroom',
    title: 'الحمام الرئيسي الهادئ',
    subtitle: 'طقوس حمام فخمة بلمسة ناعمة',
    description: 'قدّم لعائلتك وضيوفك العناية الفائقة بالمستلزمات الورقية للحمام. رولات مناديل مبطنة ناعمة وسريعة التحلل بالكامل، تضفي على روتينك الصباحي نظافة شبيهة بمسامات السحاب.',
    tag: 'راحة المنتجعات الفخمة',
    icon: Home,
    themeColor: 'from-sky-100 to-sky-300/60',
    badgeColor: 'text-sky-700 bg-sky-100/80 border-sky-200',
    imageAlt: 'Sleek luxury bathroom with stack of plush organic cotton towels and Aura cloud rolls.'
  },
  {
    id: 'dining',
    title: 'طاولات تقديم الطعام الفاخرة',
    subtitle: 'أناقة طاولات الولائم والضيافة',
    description: 'حوّل جلسات وجبات الغداء أو العشاء إلى مأدبة راقية تليق بالنخبة. قم بطي وتنسيق مناديل سفرة أورا الفاخرة بجوار أواني الطعام الفضية لإطلالة عصرية أنيقة تسر الحاضرين.',
    tag: 'مأدبة ضيافة النخبة',
    icon: UtensilsCrossed,
    themeColor: 'from-[#eae6df] to-[#d6cfc5]', // Warm cream sand
    badgeColor: 'text-[#5c5446] bg-[#eae6df]/80 border-[#d3cac1]',
    imageAlt: 'Elegant linen table setting with custom stemware and luxury embossed Table Napkins.'
  },
  {
    id: 'office',
    title: 'مكاتب ومساحات العمل العصرية',
    subtitle: 'نظافة وسلامة لا تشوبها شائبة',
    description: 'حافظ على صفاء ذهنك وإنتاجيتك بأعلى درجات التركيز. علبة مناديل وجه ممتازة وتصميم عصري يزين زاوية مكتبك يتطابق بدقة مع بيئة تقنياتك ويمنع الحساسية الموسمية.',
    tag: 'العناية بالموظفين والأعمال',
    icon: Briefcase,
    themeColor: 'from-slate-100 to-slate-300',
    badgeColor: 'text-slate-700 bg-slate-100/80 border-slate-200',
    imageAlt: 'Minimalist glass office desk with high-end laptop, notebook, and sleek facial box.'
  },
  {
    id: 'hotel',
    title: 'أجنحة الفنادق الفاخرة والضيافة',
    subtitle: 'دلال وتكامل بمستوى خدمة خمس نجوم',
    description: 'تجاوز توقعات نزلائك في أي منشأة فندقية راقية. علب مناديل الوجه المكعبة المخملية والمناديل المغلفة بدقة ممتازة تعكس اهتمامك بالتفاصيل الاستثنائية والجمالية الراقية.',
    tag: 'ضيافة النجوم الفخمة',
    icon: Hotel,
    themeColor: 'from-[#fef3c7] to-[#fde68a]/50 border-amber-200',
    badgeColor: 'text-amber-700 bg-amber-100/80 border-amber-200',
    imageAlt: 'Gold-accented hotel vanity suite with carefully curated Aura care dispensers.'
  },
  {
    id: 'kitchen',
    title: 'المطابخ والوحدات الغذائية المزدحمة',
    subtitle: 'سرعة وكفاءة النظافة للمحترفين',
    description: 'استجابة سريعة للانسكابات المائية والدهون الصعبة أثناء تحضير الطعام. مناشف المطبخ الجبارة تسحب السوائل الكثيفة بسرعة فائقة دون تفتت أو بقايا وبر على أسطح الطاولات والرخام.',
    tag: 'كفاءة طهي استثنائية',
    icon: Coffee,
    themeColor: 'from-emerald-50 to-emerald-200/50',
    badgeColor: 'text-emerald-700 bg-emerald-100/80 border-emerald-200',
    imageAlt: 'Premium quartz kitchen island with cutting boards, fresh basil, and kitchen towels.'
  }
];

export const LifestyleGallery: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState(0);

  const handleScroll = (direction: 'left' | 'right') => {
    const container = containerRef.current;
    if (!container) return;

    const scrollAmount = 350; // card width approximation
    // Swapped scroll directions for RTL native behavior
    container.scrollBy({
      left: direction === 'left' ? scrollAmount : -scrollAmount,
      behavior: 'smooth'
    });

    const nextIdx = direction === 'left' 
      ? Math.max(activeCard - 1, 0)
      : Math.min(activeCard + 1, LIFESTYLE_SCENARIOS.length - 1);
    setActiveCard(nextIdx);
  };

  return (
    <section 
      id="lifestyle" 
      className="relative py-24 bg-[#fafaf9] overflow-hidden border-t border-slate-100"
    >
      <div className="absolute inset-0 paper-texture opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Top Header layout */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div>
            <span className="text-[10px] font-sans font-bold tracking-widest text-slate-400 uppercase">
              القسم 04 // المساحات البيئية الأنيقة
            </span>
            <h2 className="text-3xl md:text-5xl font-sans font-black tracking-tight text-slate-900 leading-none mt-2">
              راحة ورفاهية <span className="font-serif italic font-light text-slate-400">متكاملة</span>. في كل مكان.
            </h2>
          </div>

          <div className="flex items-center space-x-reverse space-x-3">
            <button
              type="button"
              onClick={() => handleScroll('left')}
              className="w-11 h-11 rounded-full border border-slate-200 flex items-center justify-center bg-white hover:bg-slate-50 transition-all cursor-pointer shadow-xs"
              aria-label="Scroll left"
            >
              <ArrowLeft className="w-4 h-4 text-slate-600" />
            </button>
            <button
              type="button"
              onClick={() => handleScroll('right')}
              className="w-11 h-11 rounded-full border border-slate-200 flex items-center justify-center bg-white hover:bg-slate-50 transition-all cursor-pointer shadow-xs"
              aria-label="Scroll right"
            >
              <ArrowRight className="w-4 h-4 text-slate-600" />
            </button>
          </div>
        </div>

        {/* Horizontal Scroll Containers - modified margins for RTL wrapping */}
        <div 
          ref={containerRef}
          className="flex space-x-reverse space-x-6 overflow-x-auto pb-8 snap-x snap-mandatory scroll-smooth no-scrollbar select-none"
        >
          {LIFESTYLE_SCENARIOS.map((scen, idx) => {
            const IconComponent = scen.icon;
            return (
              <div
                key={scen.id}
                className="snap-start shrink-0 w-[85vw] sm:w-[380px] rounded-3xl bg-white p-6 border border-slate-200/50 shadow-md flex flex-col justify-between"
              >
                <div>
                  {/* Visual Snapshot Frame block - editable placeholder */}
                  <div className={`w-full h-48 rounded-2xl bg-gradient-to-br ${scen.themeColor} flex flex-col items-center justify-center p-4 relative overflow-hidden group`}>
                    
                    {/* Background visual motif representing clean modern homes */}
                    <div className="absolute inset-0 opacity-10 fiber-lines" />
                    
                    {/* Micro organic furniture layout placeholders */}
                    <IconComponent className="w-12 h-12 text-slate-700/60 drop-shadow-xs" />
                    
                    {/* Absolute visual guideline box */}
                    <div className="absolute bottom-3 left-3 right-3 text-center bg-white/70 backdrop-blur-xs py-1.5 px-3 rounded-lg border border-white/40 text-[9px] font-sans tracking-wide text-slate-600 scale-95 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      [مستندات وتفاصيل التوزيع المرئي {scen.id}]
                    </div>
                  </div>

                  {/* Badges / Category */}
                  <div className="flex items-center justify-between mt-5 mb-4">
                    <span className={`text-[9px] font-sans font-extrabold tracking-widest px-2.5 py-1 rounded border uppercase ${scen.badgeColor}`}>
                      {scen.tag}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-slate-400">
                      بيئة 0{idx + 1}
                    </span>
                  </div>

                  {/* Description text */}
                  <h3 className="text-lg font-bold text-slate-800 mb-1 leading-tight">
                    {scen.title}
                  </h3>
                  <p className="text-xs font-sans font-bold text-cyan-600 mb-2">
                    {scen.subtitle}
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {scen.description}
                  </p>
                </div>

                {/* Footnote details */}
                <div className="mt-6 pt-4 border-t border-slate-200/50 flex items-center justify-between">
                  <span className="text-[10px] font-sans text-slate-400">الاختيار المقترح:</span>
                  <span className="text-xs font-extrabold text-slate-800 uppercase tracking-widest">أورا بريميوم الفاخر</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Carousel indicator notches */}
        <div className="flex justify-center space-x-reverse space-x-1.5 mt-8">
          {LIFESTYLE_SCENARIOS.map((_, idx) => (
            <div
              key={idx}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                activeCard === idx ? 'bg-cyan-600 w-4' : 'bg-slate-300'
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
