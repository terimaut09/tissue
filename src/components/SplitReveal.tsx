import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ProductSVG } from './ProductSVG';
import { Flower2, HeartHandshake } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const SplitReveal: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftContentRef = useRef<HTMLDivElement>(null);
  const rightContentRef = useRef<HTMLDivElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    
    let ctx = gsap.context(() => {
      // Create parallax and reveal scroll trigger
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: true,
          toggleActions: 'play reverse play reverse'
        }
      });

      // Left text slide slightly on scroll (adjusted for Arabic RTL by swapping negative value)
      tl.fromTo(
        leftContentRef.current,
        { x: isMobile ? 0 : 30, opacity: 0.8 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      // Right image slide opposite direction
      tl.fromTo(
        rightContentRef.current,
        { x: isMobile ? 0 : -30, scale: 0.95 },
        { x: 0, scale: 1.05, ease: 'none' },
        0
      );

      // Smooth mask reveal
      tl.fromTo(
        maskRef.current,
        { clipPath: 'inset(15% 15% 15% 15% rounded 40px)' },
        { clipPath: 'inset(0% 0% 0% 0% rounded 0px)', ease: 'none' },
        0
      );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="split-reveal"
      ref={containerRef}
      className="relative min-h-[90vh] md:min-h-screen w-full flex flex-col justify-center bg-slate-900 text-white overflow-hidden py-16 px-6 md:px-12 select-none"
    >
      {/* Subtle background luxury fiber texture */}
      <div className="absolute inset-0 fiber-lines opacity-5 pointer-events-none" />

      {/* Split grid */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        
        {/* RIGHT COMPONENT: Premium Editorial Typography (RTL: Left Content Ref sits right as text column) */}
        <div ref={leftContentRef} className="space-y-8 relative z-20">
          <div className="inline-flex items-center space-x-reverse space-x-2 bg-slate-800 border border-slate-700 px-3.5 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-[10px] font-sans font-bold tracking-widest text-slate-300 uppercase">
              بيان ورؤية العلامة التجارية
            </span>
          </div>

          <div className="space-y-4">
            <h3 className="font-serif italic text-4xl md:text-6xl text-slate-300 font-light leading-tight">
              فائقة النعومة على البشرة.
            </h3>
            <h3 className="font-sans font-black text-5xl md:text-8xl tracking-tight uppercase leading-none text-white">
              قوية وشديدة التحمل.
            </h3>
            <p className="font-serif italic text-2xl md:text-3.5xl text-cyan-200/95 font-light pr-1">
              نقاء استثنائي يرافق جميع لحظاتك العائلية.
            </p>
          </div>

          <p className="text-slate-400 text-sm md:text-base leading-relaxed max-w-lg font-semibold">
            نحن لا نساوم أبداً في تحقيق المعايير المزدوجة للنعومة الفاخرة والقوة القصوى. كل منديل مصمم هندسياً بألياف بالغة الرقة تضمن عدم الخدش أو التهيج، مع بقاء نسيج الورق متماسكاً تماماً تحت ضغط السوائل والبلل.
          </p>

          {/* Core Brand Pillars bullet ticks */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-slate-800">
            <div className="flex items-start space-x-reverse space-x-3">
              <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-cyan-400 shrink-0">
                <Flower2 className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">نقاء مضاد للحساسية</h4>
                <p className="text-[11px] text-slate-400">تركيبة خالية من المبيّضات والصبغات الكيميائية، آمنة ومريحة لبشرة الرضع.</p>
              </div>
            </div>

            <div className="flex items-start space-x-reverse space-x-3">
              <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-emerald-400 shrink-0">
                <HeartHandshake className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">ألياف جافة معززة</h4>
                <p className="text-[11px] text-slate-400">مصفوفات نسيج مترابطة تضمن صمود المناديل ومقاومتها للتفتت أثناء البلل.</p>
              </div>
            </div>
          </div>
        </div>

        {/* LEFT COMPONENT: Masked Picture Reveal with Parallax slide (RTL visual) */}
        <div 
          ref={maskRef}
          className="relative h-[350px] md:h-[500px] rounded-3xl overflow-hidden glass-panel-dark flex items-center justify-center border border-slate-800/45 group"
          style={{
            clipPath: 'inset(0% 0% 0% 0% rounded 24px)',
            transition: 'clip-path 0.3s ease-out'
          }}
        >
          {/* Subtle background abstract gradient circle */}
          <div className="absolute w-72 h-72 rounded-full bg-radial from-cyan-500/20 to-transparent blur-2xl group-hover:scale-125 transition-transform duration-700 pointer-events-none" />

          {/* Rotated and scaled Product SVG */}
          <div 
            ref={rightContentRef} 
            className="w-72 h-72 md:w-96 md:h-96 relative z-10 transition-transform duration-300"
          >
            <ProductSVG type="box" glow className="w-full h-full object-contain filter drop-shadow-2xl" />
          </div>

          {/* Border line accent inside the preview */}
          <div className="absolute inset-4 rounded-2.5xl border border-white/5 pointer-events-none" />

          {/* Visual label overlay */}
          <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center z-20">
            <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">
              معايير العلبة // أبعاد وحماية الجودة
            </span>
            <span className="text-[10px] font-semibold text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded-sm">
              علب الورق الممتازة
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
