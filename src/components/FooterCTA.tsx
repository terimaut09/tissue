import React, { useState } from 'react';
import { ShoppingCart, Check, Heart, Mail, Phone, MapPin, Sparkles, Send, Gift } from 'lucide-react';

interface OrderItem {
  id: string;
  name: string;
  pricePerPack: number;
  qty: number;
  packSize: string;
}

export const FooterCTA: React.FC = () => {
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userAddress, setUserAddress] = useState('');
  
  const [cart, setCart] = useState<OrderItem[]>([
    { id: 'facial', name: 'أورا فيشال لوكس الفاخر للوجه (4 طبقات)', pricePerPack: 17.00, qty: 3, packSize: 'حقيبة توفيرية تحتوي على 6 علب' },
    { id: 'bath', name: 'مناديل أورا حمام السحابية المبطنة (3 طبقات)', pricePerPack: 34.00, qty: 1, packSize: 'حقيبة فخمة تحتوي على 12 رول' },
    { id: 'kitchen', name: 'رول مناشف مطبخ أورا جبارة الامتصاص', pricePerPack: 23.00, qty: 2, packSize: 'حزمة اقتصادية تحتوي على 4 رولات قوية' },
  ]);

  // Handle quantity adjustment
  const updateQty = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(item.qty + delta, 0);
        return { ...item, qty: newQty };
      }
      return item;
    }));
  };

  const calculateSubtotal = () => {
    return cart.reduce((acc, item) => acc + (item.pricePerPack * item.qty), 0);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName || !userEmail || !userAddress) return;
    
    setOrderSubmitted(true);
    // Auto reset after 4.5s
    setTimeout(() => {
      setOrderSubmitted(false);
      setShowCheckout(false);
      // Reset cart quantities
      setCart(prev => prev.map(item => ({ ...item, qty: item.id === 'facial' ? 3 : 1 })));
      setUserName('');
      setUserEmail('');
      setUserAddress('');
    }, 4500);
  };

  return (
    <section 
      id="footer-cta" 
      className="relative py-28 px-6 md:px-12 bg-gradient-to-b from-[#FAF9F6] via-indigo-50/20 to-slate-100 overflow-hidden text-slate-900 border-t border-slate-200/50"
    >
      {/* Background Soft Gradients */}
      <div className="absolute inset-0 paper-texture opacity-30 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-t from-sky-100/40 via-transparent to-transparent pointer-events-none" />

      {/* Floating sheets in background */}
      <div className="absolute top-[10%] right-[8%] w-12 h-12 opacity-15 transform rotate-12 bg-white shadow-md rounded-xs rounded-br-3xl pointer-events-none" />
      <div className="absolute top-[20%] left-[10%] w-16 h-16 opacity-20 transform -rotate-45 bg-white shadow-md rounded-xs rounded-bl-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        
        {/* Editorial Heading */}
        <div className="relative mb-8">
          <div className="inline-flex items-center space-x-reverse space-x-1.5 mb-4 bg-white/75 backdrop-blur-xs px-3.5 py-1.5 rounded-full border border-sky-100 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-sky-500" />
            <span className="text-[10px] font-sans tracking-widest text-[#1e293b] font-bold">
              ارتق بـمـسـتـوى الـنـظـافــة والـنـقــاء
            </span>
          </div>

          <h2 className="text-4xl md:text-7xl font-sans font-black tracking-tight text-slate-950 leading-none">
            عناية تمنحك شعوراً بالنقاء الذكي <br />
            <span className="font-serif italic font-light text-slate-400 capitalize">في كل يوم.</span>
          </h2>
          
          <p className="text-sm md:text-md text-slate-500 leading-relaxed max-w-xl mx-auto mt-6 font-semibold">
            عزز حيوية عائلتك اليومية عبر مجموعات مناديل أورا الفاخرة المبتكرة والمصممة لتمنح مستخدميها أعلى فحص طبي جلدي مضاد للحساسية مع قوة الامتصاص الكثيف.
          </p>
        </div>

        {/* CTA BUTTON */}
        {!showCheckout && (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <button
              type="button"
              onClick={() => setShowCheckout(true)}
              className="w-full sm:w-auto px-10 py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-full font-bold transition-all shadow-xl shadow-slate-900/10 hover:shadow-2xl hover:shadow-slate-900/20 active:scale-95 flex items-center justify-center space-x-reverse space-x-2 cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>تسوق وتوليف مجموعتك الآن</span>
            </button>
            <a
              href="mailto:care@auratissue.com?subject=Inquiry"
              className="w-full sm:w-auto px-10 py-4 glass-panel hover:bg-slate-50 transition-all text-slate-800 border border-slate-300 rounded-full font-bold inline-flex items-center justify-center active:scale-95"
            >
              استفسارات وتوريد الشركات والجهات
            </a>
          </div>
        )}

        {/* INTERACTIVE BILLING CALCULATOR DRAWER CARD */}
        {showCheckout && (
          <div className="mt-12 text-right bg-white rounded-3xl p-6 md:p-8 border border-slate-200/60 shadow-2xl max-w-2xl mx-auto transform transition-all duration-500">
            <div className="flex justify-between items-center pb-4 border-b border-slate-200/60 mb-6">
              <div>
                <h3 className="font-sans font-black text-lg text-slate-900 tracking-wide">
                  لوحة مبيعات أورا الذكية
                </h3>
                <p className="text-xs text-slate-400">اختر كمية المنتجات الفاخرة للوجه أو المطبخ لتجربة احتساب الفاتورة الافتراضية.</p>
              </div>
              <button
                type="button"
                onClick={() => setShowCheckout(false)}
                className="text-xs font-sans font-extrabold text-slate-400 hover:text-slate-800 transition-colors uppercase px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-50"
              >
                إلغاء الأمر
              </button>
            </div>

            {orderSubmitted ? (
              /* Success Stage */
              <div className="p-8 text-center space-y-4 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-500 flex items-center justify-center mx-auto shadow-md">
                  <Check className="w-8 h-8 animate-bounce" />
                </div>
                <h4 className="text-xl font-bold text-slate-900">تم تأكيد طلب العناية بنجاح!</h4>
                <p className="text-sm text-slate-500 leading-relaxed max-w-sm mx-auto">
                  شكراً لك يا فخر أورا، <span className="font-extrabold text-slate-800">{userName}</span>. يجري تعبئة شحنتك الحريرية وتجهيزها بمسارات التعقيم والروبوتات في المصنع.
                </p>
                <div className="p-3.5 bg-slate-50 rounded-xl border border-dashed border-slate-200 text-xs font-mono text-slate-500 max-w-xs mx-auto">
                  رمز التتبع الآلي للمطابقة: <span className="font-bold text-sky-600 font-mono">AUR-2940251-CARE</span>
                </div>
                <p className="text-[10px] text-slate-400">سيتم استئناف إعادة تشغيل لوحة المبيعات بعد قليل...</p>
              </div>
            ) : (
              /* Shopping Form */
              <form onSubmit={handlePlaceOrder} className="space-y-6">
                
                {/* List items */}
                <div className="space-y-3.5">
                  <p className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider">توليف وتعديل عبوة النظافة والنعومة</p>
                  {cart.map((item) => (
                    <div 
                      key={item.id}
                      className="p-3 bg-slate-50 rounded-2xl border border-slate-200/40 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3"
                    >
                      <div>
                        <p className="text-xs font-sans font-bold text-cyan-600 uppercase">{item.packSize}</p>
                        <h4 className="text-sm font-bold text-slate-800 leading-tight">{item.name}</h4>
                        <p className="text-xs text-slate-400 leading-tight mt-0.5">{item.pricePerPack.toFixed(2)} ر.س / للحقيبة</p>
                      </div>

                      {/* Math stepper counter */}
                      <div className="flex items-center space-x-reverse space-x-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, -1)}
                          className="w-8 h-8 rounded-full border border-slate-300 bg-white hover:bg-slate-100 flex items-center justify-center text-slate-600 font-bold font-mono transition-colors text-sm"
                        >
                          -
                        </button>
                        <span className="w-8 text-center text-sm font-black font-mono text-slate-800">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          className="w-8 h-8 rounded-full border border-slate-300 bg-white hover:bg-slate-100 flex items-center justify-center text-slate-600 font-bold font-mono transition-colors text-sm"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Subtotal calculation display */}
                <div className="p-4 bg-sky-50/50 rounded-2xl border border-sky-100 flex justify-between items-center text-sm font-sans font-bold">
                  <div className="flex items-center space-x-reverse space-x-2">
                    <Gift className="w-4 h-4 text-sky-500 animate-pulse" />
                    <span className="text-slate-600">القيمة الإجمالية الافتراضية للفاتورة:</span>
                  </div>
                  <span className="text-lg text-slate-900 font-black font-mono">
                    {calculateSubtotal().toFixed(2)} ر.س
                  </span>
                </div>

                {/* Shipping input form */}
                <div className="space-y-4">
                  <p className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider">بيانات التوجيه للشحنات</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="user-name" className="block text-xs font-semibold text-slate-500 mb-1">الاسم بالكامل</label>
                      <input
                        id="user-name"
                        type="text"
                        required
                        placeholder="مثال: عبد الله بن أحمد"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-slate-800 text-xs text-slate-800 font-semibold"
                      />
                    </div>
                    <div>
                      <label htmlFor="user-email" className="block text-xs font-semibold text-slate-500 mb-1">البريد الإلكتروني للفواتير</label>
                      <input
                        id="user-email"
                        type="email"
                        required
                        placeholder="abdullah@example.com"
                        value={userEmail}
                        onChange={(e) => setUserEmail(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-slate-800 text-xs text-slate-800 font-semibold"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="user-address" className="block text-xs font-semibold text-slate-500 mb-1">عنوان التوصيل السكني بالتفصيل</label>
                    <input
                      id="user-address"
                      type="text"
                      required
                      placeholder="مثال: حي الملك فهد، شارع الضباب، رقم مجمع 201، الرياض"
                      value={userAddress}
                      onChange={(e) => setUserAddress(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-slate-800 text-xs text-slate-700 font-semibold"
                    />
                  </div>
                </div>

                {/* Confirm order button */}
                <button
                  type="submit"
                  disabled={calculateSubtotal() === 0}
                  className={`w-full py-3.5 rounded-xl text-xs uppercase tracking-widest font-black text-white transition-all shadow-md flex items-center justify-center space-x-reverse space-x-2 ${
                    calculateSubtotal() === 0
                      ? 'bg-slate-300 cursor-not-allowed'
                      : 'bg-slate-950 hover:bg-slate-800 active:scale-98 cursor-pointer'
                  }`}
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>دفع وتأكيد شحن عبوة العناية الفاخرة</span>
                </button>
              </form>
            )}
          </div>
        )}

        {/* Footer info link clusters */}
        <div className="mt-24 pt-12 border-t border-slate-200/60 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-right">
          
          <div className="space-y-4">
            <div className="flex items-center space-x-reverse space-x-2">
              <div className="w-7 h-7 rounded-full bg-slate-900 flex items-center justify-center text-white font-sans font-bold text-sm">
                أ
              </div>
              <span className="font-sans font-black tracking-widest text-[#1e293b]">أورا</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-semibold">
              علامة تجارية رائدة تقدم أرقى مناديل العناية والورق السليلوزي الفاخر. مصممة من ناتج السليلوز الطبيعي العضوي 100%، وخالية كلياً من الكلور والمواد الضارة لتلامس طفلك وعائلتك بنقاء دائم.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-sans font-bold text-slate-400 uppercase tracking-widest">مجموعاتنا</h4>
            <ul className="space-y-2 text-xs font-semibold text-slate-600">
              <li><a href="#scroll-showcase" className="hover:text-cyan-600 transition-colors">مناديل الوجه الفاخرة (لوكس)</a></li>
              <li><a href="#scroll-showcase" className="hover:text-cyan-600 transition-colors">رولات مناديل الحمام السحابية</a></li>
              <li><a href="#scroll-showcase" className="hover:text-cyan-600 transition-colors">مناشف المطبخ جبارة الامتصاص</a></li>
              <li><a href="#scroll-showcase" className="hover:text-cyan-600 transition-colors">مناديل الطعام والضيافة الراقية</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-sans font-bold text-slate-400 uppercase tracking-widest">برامج الاستدامة البيئية</h4>
            <ul className="space-y-2 text-xs font-semibold text-slate-600">
              <li><span className="text-slate-500">لب السيليلوز البكر الطبيعي 100%</span></li>
              <li><span className="text-slate-500">غابات الرعاية والحصاد المعتمدة FSC®</span></li>
              <li><span className="text-slate-500">نقاء ناصع بدون كلور أو إضافات</span></li>
              <li><span className="text-slate-500">سلامة ذوبان الألياف في شبكات الصرف</span></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-sans font-bold text-slate-400 uppercase tracking-widest">مركز الرعاية المباشر</h4>
            <div className="space-y-2 text-xs text-slate-500 font-semibold">
              <div className="flex items-center space-x-reverse space-x-2">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span>care@auratissue.com</span>
              </div>
              <div className="flex items-center space-x-reverse space-x-2">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                <span>+1 (800) 555-AURA</span>
              </div>
              <div className="flex items-center space-x-reverse space-x-2">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>حي الغابات الخضراء، أوريغون</span>
              </div>
            </div>
          </div>
          
        </div>

        {/* Brand Copyright */}
        <div className="mt-16 pt-8 border-t border-slate-200/40 text-center flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-sans text-slate-400">
          <p>© 2026 أورا للعناية الرائدة والمناديل الفاخرة المبتكرة. جميع الحقوق محفوظة.</p>
          <div className="flex space-x-reverse space-x-4">
            <span className="hover:text-slate-600 transition-colors pointer-events-auto cursor-help" title="Tested clinically by dermatologists and chemical engineering standards.">الضمان الطبي الجلدي للنعومة</span>
            <span className="hover:text-slate-600 transition-colors">شروط النقاء والاستدامة</span>
          </div>
          <div className="flex items-center space-x-reverse space-x-1">
            <span>صُنع بـحـب وعناية فائقة </span>
            <Heart className="w-3 h-3 text-red-400 fill-red-400/20" />
            <span>من أجل بشرات طبيعية مفعمة بالنظافة.</span>
          </div>
        </div>

      </div>
    </section>
  );
};
