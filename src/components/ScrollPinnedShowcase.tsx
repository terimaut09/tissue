import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ProductSVG } from './ProductSVG';
import { Sparkles, ChevronLeft, Check } from 'lucide-react';
import { TissueProduct } from '../types';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const SHOWCASE_PRODUCTS: TissueProduct[] = [
  {
    id: 'facial-luxe',
    name: 'أورا فيشال لوكس الفاخر',
    category: 'مناديل الوجه الفخمة',
    tagline: 'نعومة فائقة لا تشوبها شائبة لملامسة أدق تفاصيل بشرتك.',
    description: 'منسوجة بدقة متكاملة بتكنولوجيا الطيات الدقيقة المتقدمة. توفر مناديل أورا للوجه كثافة متميزة تتكون من 4 طبقات لتمنحك نقاءً حريرياً يمنع تهيج البشرة الحساسة ويلطفها بلطف فعال.',
    features: ['معتمد من أطباء الجلدية وصالح للأطفال', 'كثافة وقوة تحمل فائقة من 4 طبقات متينة', 'معزز بخلاصة الشيا المهدئة للبشرة والجفون', 'نقاء تام طبيعي 100% خالٍ من العطور'],
    softnessRating: 5,
    absorbencyRating: 4,
    bgColor: 'bg-slate-50',
    accentColor: '#0ea5e9',
    imagePlaceholderId: 'box'
  },
  {
    id: 'cloud-toilet',
    name: 'مناديل أورا حمام السحابية',
    category: 'مناديل الحمام الفخمة',
    tagline: 'سمك فخم وكثافة مذهلة مصممة لنظافة وحماية تامة.',
    description: 'تمت صياغتها بالكامل من ألياف السليلوز النباتية العضوية لتوفر ملمساً مبطناً شديد النعومة والانتفاخ. تركيبة ذكية تضمن سرعة الذوبان التام دون إلحاق الضرر بالسباكة أو ترك أي وبر.',
    features: ['منسوج بمسامات السحاب المبطن الناعم', 'سريع التفتت والتحلل التام في شبكات الصرف', 'خالٍ تماماً من بقايا الوبر والغبار السليولوزي', 'تغليف بيئي آمن قابل لإعادة التدوير بالكامل'],
    softnessRating: 5,
    absorbencyRating: 5,
    bgColor: 'bg-[#fafcfc]',
    accentColor: '#14b8a6',
    imagePlaceholderId: 'toilet-role'
  },
  {
    id: 'absorba-kitchen',
    name: 'رول مناشف مطبخ أورا جبارة الامتصاص',
    category: 'رولات المطبخ المتينة',
    tagline: 'قوة امتصاص هائلة في غلاف ناعم ومرن للغاية للاستخدام اليومي.',
    description: 'تتميز بتكنولوجيا الفجوات والجيوب الحابسة للسوائل الحاصلة على براءة اختراع. مصممة لتمتص ما يصل إلى 10 أضعاف وزنها من السوائل دون أن تتمزق أو تذوب وتصنف كآمنة تماماً للملامسة المباشرة للأغذية.',
    features: ['تكنولوجيا جيوب الوافل العميقة للامتصاص', 'مقاومة خارقة للتمزق الشديد حتى عند البلل', 'تسحب الزيوت الصعبة والدهون بكفاءة غسيلية', 'مرخصة وخاضعة لمعايير إدارة الأغذية والأدوية FDA'],
    softnessRating: 3,
    absorbencyRating: 5,
    bgColor: 'bg-[#faf9f6]',
    accentColor: '#eab308',
    imagePlaceholderId: 'kitchen-roll'
  },
  {
    id: 'opulent-dinner',
    name: 'مناديل سفرة أورا الفاخرة للولائم',
    category: 'مناديل السفرة والضيافة',
    tagline: 'عنوان الأناقة البصرية لكافة تجمعات الطعام والولائم الراقية.',
    description: 'تتميز بملمس الكتان الفاخر والكثافة الثقيلة لتضيف لمسة رقي وجمال على السفرة. مزينة بإطار منقوش متصل وثابت لتمنح ضيوفك لمسة تليق بمستوى ترحيبك وتستوعب البقع الصعبة.',
    features: ['ألياف بديلة للكتان تمنحك فخامة ملمس القماش', 'إطارات كلاسيكية مزخرفة ونقوش بارزة', 'حجم مثالي كبير ومريح للطي والمسح الفاخر', 'تحتفظ بالطي والتنسيقات الهندسية على الطاولات'],
    softnessRating: 4,
    absorbencyRating: 4,
    bgColor: 'bg-zinc-50',
    accentColor: '#3f3f46',
    imagePlaceholderId: 'napkins'
  }
];

export const ScrollPinnedShowcase: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const productWrapperRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const pinSection = pinRef.current;
    if (!pinSection) return;

    const isMobile = window.innerWidth < 768;

    let ctx = gsap.context(() => {
      if (!isMobile) {
        // Timeline for scrolling animations across 4 panels
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinSection,
            start: 'top top',
            end: '+=300%', // 4 slides means 3 scrolls worth of depth
            pin: true,
            scrub: 1,
            onUpdate: (self) => {
              const computedIndex = Math.min(
                Math.floor(self.progress * 4),
                SHOWCASE_PRODUCTS.length - 1
              );
              setActiveIndex(computedIndex);
            }
          }
        });

        // Loop through each transition
        SHOWCASE_PRODUCTS.forEach((_, i) => {
          if (i === 0) return;

          const progressMark = i;

          // Transition background colors smoothly
          tl.to(pinSection, {
            backgroundColor: i === 1 ? '#f0fdf4' : i === 2 ? '#fafaf6' : '#f8fafc',
            duration: 0.8,
          }, `slide-${progressMark}-start`)
          // Rotate and bounce product image slightly as it shifts
          .to(productWrapperRef.current, {
            rotation: i * -45, // counter rotation since RTL can be inverted visually
            scale: i % 2 === 0 ? 1.05 : 0.95,
            y: i % 2 === 0 ? -10 : 10,
            duration: 0.8,
            ease: 'power2.inOut',
          }, `slide-${progressMark}-start`);

          // Slide and Fade product content transitions
          tl.fromTo(
            `.showcase-info-${i}`,
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
            `slide-${progressMark}-start`
          );
          
          tl.to(
            `.showcase-info-${i - 1}`,
            { y: -50, opacity: 0, duration: 0.5 },
            `slide-${progressMark}-start`
          );
        });
      }
    }, scrollContainerRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div ref={scrollContainerRef}>
      <div
        id="scroll-showcase"
        ref={pinRef}
        className="relative min-h-screen bg-slate-50 transition-colors duration-1000 flex flex-col justify-center py-20 px-6 md:px-12 overflow-hidden select-none"
      >
        {/* Soft floating paper texture overlay */}
        <div className="absolute inset-0 paper-texture opacity-30 pointer-events-none" />

        {/* Header Indicator */}
        <div className="absolute top-12 left-6 md:left-12 right-6 md:right-12 flex justify-between items-center z-20 pointer-events-none">
          <div>
            <span className="text-[10px] md:text-sm font-mono tracking-widest text-slate-400 uppercase">
              القسم 02 // جوهر المنتجات الفاخرة
            </span>
            <h2 className="text-lg font-sans font-bold text-slate-800 tracking-wide mt-1">
              مجموعات أورا النقية بالكامل
            </h2>
          </div>
          <div className="hidden md:flex items-center space-x-reverse space-x-3 bg-white/60 backdrop-blur-xs px-4 py-2 rounded-full border border-slate-200/40 shadow-xs">
            {SHOWCASE_PRODUCTS.map((prod, idx) => (
              <button
                key={prod.id}
                type="button"
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  activeIndex === idx ? 'bg-slate-900 w-5' : 'bg-slate-300'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Main Split Grid */}
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* RIGHT (Arabic RTL): Tissue Product Specifications (Desktop Pinned content) */}
          <div className="order-2 lg:order-1 lg:col-span-5 relative h-[360px] md:h-[450px] flex items-center">
            {SHOWCASE_PRODUCTS.map((product, index) => {
              const active = activeIndex === index;
              return (
                <div
                  key={product.id}
                  className={`absolute inset-0 flex flex-col justify-center transition-all duration-700 ease-out ${
                    active 
                      ? 'opacity-100 translate-y-0 pointer-events-auto z-15' 
                      : 'opacity-0 translate-y-8 pointer-events-none z-0'
                  } showcase-info-${index}`}
                >
                  <div className="flex items-center space-x-reverse space-x-2 text-xs font-bold text-sky-600 tracking-widest uppercase mb-3 font-sans">
                    <Sparkles className="w-4 h-4 text-sky-500" />
                    <span>{product.category}</span>
                  </div>

                  <h3 className="font-serif text-3xl md:text-5xl text-slate-900 font-extrabold leading-tight mb-4">
                    {product.name}
                  </h3>

                  <p className="font-sans font-bold text-md text-slate-800 tracking-wide mb-3">
                    {product.tagline}
                  </p>

                  <p className="text-slate-500 text-sm leading-relaxed mb-6">
                    {product.description}
                  </p>

                  {/* Brand Ratings bars */}
                  <div className="space-y-3 mb-6 bg-white/50 backdrop-blur-xs p-5 rounded-2xl border border-slate-200/30">
                    <div>
                      <div className="flex justify-between text-xs font-bold text-slate-600 mb-1">
                        <span>مؤشر النقاء والنعومة الفائقة</span>
                        <span>{product.softnessRating}/5.0</span>
                      </div>
                      <div className="w-full bg-slate-200/60 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-sky-400 to-sky-500 transition-all duration-1000 ease-out"
                          style={{ width: `${(product.softnessRating / 5) * 100}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-bold text-slate-600 mb-1">
                        <span>قوة امتصاص السوائل الاستثنائية</span>
                        <span>{product.absorbencyRating}/5.0</span>
                      </div>
                      <div className="w-full bg-slate-200/60 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-teal-400 to-teal-500 transition-all duration-1000 ease-out"
                          style={{ width: `${(product.absorbencyRating / 5) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* CTA link to order */}
                  <div>
                    <button
                      type="button"
                      onClick={() => {
                        const el = document.getElementById('footer-cta');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="group inline-flex items-center space-x-reverse space-x-2 text-xs uppercase font-bold text-slate-950 hover:text-sky-600 transition-colors"
                    >
                      <span>تخصيص وطلب هذه المجموعة المميزة</span>
                      <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CENTER: Pinned Product Visual Element */}
          <div className="order-1 lg:order-2 lg:col-span-4 flex justify-center items-center relative h-[300px] lg:h-[450px]">
            {/* Background floating water droplets / cloud bubbles based on category */}
            <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
              <div 
                className="w-72 h-72 rounded-full blur-3xl absolute opacity-30 transition-all duration-1000"
                style={{
                  backgroundColor: SHOWCASE_PRODUCTS[activeIndex].accentColor
                }}
              />
            </div>

            {/* Rotating container connected to ScrollTrigger on desktop */}
            <div
              ref={productWrapperRef}
              className="w-64 h-64 md:w-80 md:h-80 relative flex items-center justify-center transition-all duration-700 ease-out"
              style={{
                filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.06))'
              }}
            >
              {DSHOWCASE_PRODUCTS_RENDER()}
            </div>
          </div>

          {/* LEFT (Arabic RTL): Checklist details of current selection */}
          <div className="order-3 lg:order-3 lg:col-span-3 space-y-4 lg:pr-4">
            <h4 className="text-xs font-mono font-bold text-slate-400 tracking-wider uppercase mb-2">
              شهادات وضمانات الاعتماد
            </h4>

            {SHOWCASE_PRODUCTS.map((product, index) => {
              const active = activeIndex === index;
              return (
                <div
                  key={product.id + '-checklist'}
                  className={`transition-all duration-700 space-y-3.5 ${
                    active ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-6 absolute pointer-events-none'
                  }`}
                  style={{ display: active ? 'block' : 'none' }}
                >
                  {product.features.map((feature, fIdx) => (
                    <div
                      key={product.id + '-feat-' + fIdx}
                      className="flex items-start space-x-reverse space-x-3 p-3.5 bg-white/40 border border-slate-200/20 rounded-2xl hover:bg-white/80 transition-all duration-300 shadow-xs"
                    >
                      <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-500 mt-0.5 shrink-0">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs font-bold text-slate-600 leading-tight">
                        {feature}
                      </span>
                    </div>
                  ))}

                  <div className="p-4 bg-slate-900 text-white rounded-2xl shadow-md border border-slate-800 text-xs flex items-center justify-between mt-6">
                    <div>
                      <p className="font-extrabold text-[10px] tracking-wider text-slate-400 uppercase">المعيار البيئي</p>
                      <p className="font-sans font-medium text-white">لب معتمد من مجلس رعاية الغابات FSC®</p>
                    </div>
                    <span className="px-2.5 py-1 rounded bg-slate-800 text-[10px] text-emerald-300 font-mono">حالة الاعتماد: صالح للمطابقة</span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Mobile Swipe Notice (Visible on smaller viewports) */}
        <div className="relative mt-8 text-center text-xs text-slate-400 font-mono lg:hidden pointer-events-none">
          <span>تصفح لرؤية تأثيرات الـ GSAP التفاعلية المدهشة على شاشات سطح المكتب.</span>
        </div>
      </div>
    </div>
  );

  function DSHOWCASE_PRODUCTS_RENDER() {
    return SHOWCASE_PRODUCTS.map((prod, index) => {
      const active = activeIndex === index;
      return (
        <div
          key={prod.id}
          className={`absolute inset-0 transition-opacity duration-500 ${
            active ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        >
          <ProductSVG type={prod.imagePlaceholderId} className="w-full h-full" />
        </div>
      );
    });
  }
};
