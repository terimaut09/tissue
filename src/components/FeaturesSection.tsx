import React from 'react';
import { Sparkles, Droplet, Leaf, HeartHandshake, PackageCheck, Award, CheckCircle } from 'lucide-react';
import { PremiumFeature } from '../types';

const COMPONENT_ICONS = {
  Sparkles: Sparkles,
  Droplet: Droplet,
  Leaf: Leaf,
  HeartHandshake: HeartHandshake,
  PackageCheck: PackageCheck,
};

const FEATURE_LIST: PremiumFeature[] = [
  {
    id: 'extra-soft',
    title: 'نعومة منفوشة مضاعفة',
    description: 'عملية تجفيف هوائية بالغة التطور تضخ الهواء الناعم داخل ألياف السليلوز العضوية عوضاً عن كبسها المسطح، لتحتفظ بالهواء بداخلها.',
    iconName: 'Sparkles'
  },
  {
    id: 'absorbency',
    title: 'امتصاص جبار وفائق',
    description: 'نقوش دائرية بارزة دقيقة توزع السوائل على الفور وتحتجزها داخل غرف نسيجية متينة تمنع تفتت الألياف الورقية.',
    iconName: 'Droplet'
  },
  {
    id: 'skin',
    title: 'نقاء تام مضاد للحساسية',
    description: 'صياغة طبيعية خالية كلياً من الكلور، المواد البلاستيكية، المبيضات البصرية، أو العطور المصنعة التي تسبب إزعاج الرضيع.',
    iconName: 'HeartHandshake'
  },
  {
    id: 'eco',
    title: 'لب شهادات FSC® الموثوقة',
    description: 'يتم حصاد الخشب الطبيعي فقط من أراض وغابات محمية بمسؤولية فائقة تساهم في تحقيق الدورة الحيوية للأكسجين والغلاف الجوي.',
    iconName: 'Leaf'
  },
  {
    id: 'package',
    title: 'إغلاق تعقيم آلي مضاعف',
    description: 'يتم تفريغ الهواء وتعقيم المنتج بالكامل حرارياً عند 140 درجة مئوية على مسارات الروبوتات الآوتوماتيكية للحماية من الغبار.',
    iconName: 'PackageCheck'
  }
];

export const FeaturesSection: React.FC = () => {
  return (
    <section 
      id="features" 
      className="relative py-24 px-6 md:px-12 bg-white overflow-hidden border-t border-slate-100"
    >
      {/* Background Soft Blobs */}
      <div className="absolute top-1/2 left-[5%] w-80 h-80 rounded-full bg-emerald-50/30 blur-3xl" />
      <div className="absolute bottom-1/4 right-[5%] w-96 h-96 rounded-full bg-sky-50/40 blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Editorial Title */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-[10px] font-sans font-bold tracking-widest text-slate-400 uppercase">
            القسم 05 // المعايير والاعتمادات الصحية الدولية
          </span>
          <h2 className="text-3xl md:text-5xl font-sans font-black tracking-tight text-slate-900 leading-none mt-2">
            مـصـمـم لأقـسـى درجات <span className="font-serif italic font-light text-slate-400">النقاء والـجـودة</span>
          </h2>
          <p className="text-sm text-slate-500 leading-relaxed font-semibold mt-4">
            تحترم عمليات الابتكار وصناعة الورق النقاء الكيميائي الصارم، وصحة الجلد الطبيعية، والاستدامة الإيكولوجية لضمان صناعة وتقديم مناديل فاخرة تثري نمط معيشتك.
          </p>
        </div>

        {/* Bento Grid Features Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {FEATURE_LIST.map((feat) => {
            const Icon = COMPONENT_ICONS[feat.iconName];
            return (
              <div
                key={feat.id}
                className="group p-6 bg-slate-50 rounded-3xl border border-slate-200/40 hover:bg-white hover:border-slate-300 hover:shadow-2xl hover:shadow-slate-100/80 transition-all duration-500 flex flex-col justify-between"
              >
                <div>
                  {/* Floating Icon box */}
                  <div className="w-11 h-11 rounded-2xl bg-white border border-slate-200/40 shadow-xs flex items-center justify-center text-slate-700 group-hover:bg-gradient-to-tr group-hover:from-cyan-500 group-hover:to-teal-400 group-hover:text-white transition-all duration-500 mb-6 shrink-0">
                    <Icon className="w-5 h-5 group-hover:rotate-12 transition-transform duration-500" />
                  </div>

                  <h3 className="font-sans font-bold text-base text-slate-800 mb-2 leading-tight">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed min-h-[64px]">
                    {feat.description}
                  </p>
                </div>

                {/* Aesthetic status tick */}
                <div className="mt-8 flex items-center space-x-reverse space-x-2 text-[10px] font-sans text-emerald-600 font-extrabold">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>معتمد معملياً وطبياً</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Interactive laboratory guarantee report card Report */}
        <div className="mt-16 p-8 rounded-3.5xl bg-gradient-to-r from-sky-50 via-teal-50/30 to-indigo-50/20 border border-slate-200/50 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-sm">
          <div className="flex items-start space-x-reverse space-x-4">
            <div className="w-12 h-12 bg-white border border-slate-200/50 rounded-full flex items-center justify-center text-sky-500 shrink-0 shadow-xs">
              <Award className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h4 className="text-md font-bold text-slate-900 mb-1 leading-none">مختوم وحاصل على اعتماد Dermatest® 5-Star الألماني</h4>
              <p className="text-xs text-slate-500 leading-relaxed max-w-xl font-medium">
                تخضع كتل ونواتج أورا السليلوزية لاختبارات حماية البشرة الحساسة تحت إشراف أخصائي الجلدية الألمان، مسجلة عدم استثارة أو أي تفاعلات كيميائية سلبية في 48 ساعة متواصلة.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-reverse space-x-6 shrink-0 border-t lg:border-t-0 border-slate-200 lg:pt-0 pt-6">
            <div className="text-center">
              <p className="text-2xl font-black text-slate-900 tracking-tight leading-none">0.0%</p>
              <p className="text-[10px] font-sans font-bold text-slate-400 uppercase mt-1">مؤشر حساسية البشرة</p>
            </div>
            <div className="h-8 w-px bg-slate-300" />
            <div className="text-center">
              <p className="text-2xl font-black text-slate-900 tracking-tight leading-none">100%</p>
              <p className="text-[10px] font-sans font-bold text-slate-400 uppercase mt-1">منتج متحلل عضوياً بالكامل</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
