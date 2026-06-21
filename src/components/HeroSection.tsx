import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ProductSVG } from './ProductSVG';
import { BlurredBlobs, FloatingTissues, GridFiberPattern } from './BackgroundElements';
import { Sparkles, ArrowLeft, ShieldCheck, Heart } from 'lucide-react';

interface HeroSectionProps {
  onExploreClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreClick }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const title1Ref = useRef<HTMLSpanElement>(null);
  const title2Ref = useRef<HTMLSpanElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Elegant entrance animation with GSAP
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Animate background texture fade in
      tl.fromTo(
        '.hero-bg',
        { opacity: 0 },
        { opacity: 1, duration: 1.5 }
      );

      // Slide and fade title lines
      tl.fromTo(
        [title1Ref.current, title2Ref.current],
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.15 },
        '-=1'
      );

      // Slide and fade subtitle
      tl.fromTo(
        subtitleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        '-=0.7'
      );

      // Animate badges & CTAs
      tl.fromTo(
        [badgesRef.current, ctaRef.current],
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 },
        '-=0.6'
      );

      // Product center image entrance with a slight float-up and rotate
      tl.fromTo(
        imageRef.current,
        { scale: 0.85, y: 70, rotation: -4, opacity: 0 },
        { scale: 1, y: 0, rotation: 0, opacity: 1, duration: 1.4, ease: 'back.out(1.2)' },
        '-=1'
      );

      // Float effect for product (continuous idle loop)
      gsap.to(imageRef.current, {
        y: -15,
        rotation: 2,
        duration: 3,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero-section"
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden hero-bg bg-gradient-to-b from-brand-soft via-brand-blue/30 to-white"
    >
      {/* Background Ambience */}
      <GridFiberPattern />
      <BlurredBlobs />
      <FloatingTissues />

      {/* Decorative floating note */}
      <div className="absolute top-32 left-12 hidden xl:flex glass-panel px-4 py-2.5 rounded-full z-20 text-xs text-slate-500 font-mono shadow-sm border border-slate-200/50 items-center space-x-reverse space-x-2">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span className="font-sans">العناية: خشب طبيعي بكر نقي 100% معتمد</span>
      </div>

      {/* Professional Brand Header Navigator */}
      <nav className="relative z-30 px-6 py-5 md:px-12 md:py-6 flex justify-between items-center max-w-7xl w-full mx-auto">
        <div className="flex items-center space-x-reverse space-x-2">
          {/* Brand Logo - pure aesthetic */}
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-accent to-emerald-400 flex items-center justify-center text-white font-sans font-bold text-lg shadow-sm">
            أ
          </div>
          <span className="font-sans font-black tracking-[0.2em] text-slate-950 text-2xl">
            أورا
          </span>
        </div>

        {/* Desktop Navigation Link aesthetics - realistic branding */}
        <div className="hidden md:flex space-x-reverse space-x-8 text-sm font-semibold text-slate-600">
          <a href="#hero-section" className="hover:text-cyan-600 transition-colors">الرئيسية</a>
          <a href="#scroll-showcase" className="hover:text-cyan-600 transition-colors">العرض التفاعلي</a>
          <a href="#categories" className="hover:text-cyan-600 transition-colors">المجموعات</a>
          <a href="#split-reveal" className="hover:text-cyan-600 transition-colors">فلسفتنا</a>
          <a href="#lifestyle" className="hover:text-cyan-600 transition-colors">أسلوب الحياة</a>
          <a href="#features" className="hover:text-cyan-600 transition-colors">ضمان الجودة</a>
        </div>

        {/* CTA Button */}
        <div>
          <button 
            type="button"
            onClick={onExploreClick}
            className="text-xs font-semibold text-white bg-slate-900 px-5 py-2.5 rounded-full hover:bg-slate-800 transition-all shadow-md active:scale-95"
          >
            اكتشف عالم أورا
          </button>
        </div>
      </nav>

      {/* Hero Content & Centerpiece */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 pt-10 pb-16 flex flex-col items-center justify-center flex-1 w-full text-center">
        {/* Subtle Brand Badge */}
        <div 
          ref={badgesRef} 
          className="mb-6 inline-flex items-center space-x-reverse space-x-2 bg-sky-50/80 border border-sky-100 px-4 py-2 rounded-full shadow-xs"
        >
          <Sparkles className="w-3.5 h-3.5 text-sky-500 animate-spin" />
          <span className="text-xs font-bold text-sky-700">
            تكنولوجيا النعومة الحريرية الفائقة من الجيل الجديد
          </span>
        </div>

        {/* Large Editorial Headline */}
        <h1 className="max-w-4xl text-5xl md:text-8xl tracking-tight leading-none mb-6">
          <span 
            ref={title1Ref} 
            className="block font-serif font-light text-slate-400 mb-2"
          >
            قمة المناديل
          </span>
          <span 
            ref={title2Ref} 
            className="block font-sans font-black text-slate-900 tracking-tight uppercase drop-shadow-xs"
          >
            النعومة والنقاء
          </span>
        </h1>

        {/* Subtitle */}
        <p 
          ref={subtitleRef} 
          className="max-w-xl text-md md:text-lg text-slate-500 leading-relaxed font-medium mb-8 mx-auto"
        >
          عناية فائقة بالمناديل الورقية مصممة لتمنحك أقصى درجات الراحة، النظافة والانتعاش اليومي. مصنوعة من ألياف السليلوز المستخلصة بطرق مستدامة لتداعب بشرتك بلطف.
        </p>

        {/* CTA Buttons */}
        <div 
          ref={ctaRef} 
          className="flex flex-col sm:flex-row items-center justify-center gap-4 z-30"
        >
          <button
            type="button"
            onClick={onExploreClick}
            className="group w-full sm:w-auto px-8 py-3.5 bg-slate-900 text-white rounded-full font-bold inline-flex items-center justify-center space-x-reverse space-x-2.5 transition-all duration-300 hover:bg-slate-800 shadow-lg shadow-slate-900/10 active:scale-95"
          >
            <span>استكشف المنتجات</span>
            <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
          </button>
          
          <button
            type="button"
            onClick={() => {
              const el = document.getElementById('footer-cta');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-8 py-3.5 glass-panel text-slate-800 hover:bg-slate-50 hover:text-slate-950 rounded-full font-bold transition-all inline-flex items-center justify-center border border-slate-300/60 active:scale-95"
          >
            <span>اطلب المنتجات الآن</span>
          </button>
        </div>

        {/* Centerpiece Vector Graphic with GSAP float */}
        <div 
          ref={imageRef} 
          className="w-80 h-80 md:w-[450px] md:h-[450px] max-w-full relative mt-8 select-none pointer-events-none"
        >
          {/* Main Hero Product SVG - Facial tissue box */}
          <ProductSVG type="box" glow className="w-full h-full object-contain" />
        </div>
      </div>

      {/* Decorative Bottom Footer details - editorial style */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 py-6 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-semibold text-slate-400">
        <div className="flex items-center space-x-reverse space-x-2">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>تم اختباره جلدياً • مضاد للحساسية 100%</span>
        </div>
        <div className="flex items-center space-x-reverse space-x-4">
          <span>خالٍ من المبيضات البصرية ومواد الكلور</span>
          <span>•</span>
          <span>لب خشب مستخلص بالكامل بطرق مستدامة</span>
        </div>
        <div className="flex items-center space-x-reverse space-x-1.5 text-slate-500">
          <Heart className="w-3.5 h-3.5 fill-red-400/20 text-red-400 animate-pulse" />
          <span>مصنوع لراحة استثنائية وعناية يومية</span>
        </div>
      </div>
    </section>
  );
};
