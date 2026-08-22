import React from 'react';
import { COURSE_MODULES, WHATSAPP_NUMBER, FACEBOOK_URL } from '../data/academyData';
import { CourseModule } from '../types';
import { MessageCircle, Facebook, Sparkles } from 'lucide-react';

interface CourseModulesGridProps {
  onSelectModule: (module: CourseModule) => void;
  onOpenOrderModal: (moduleId?: string) => void;
}

export const CourseModulesGrid: React.FC<CourseModulesGridProps> = ({
  onSelectModule,
  onOpenOrderModal
}) => {
  return (
    <section id="course-modules-section" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
        <div className="inline-flex items-center gap-2 bg-[#84cc16]/15 text-[#3f6212] font-bold text-xs px-4 py-1.5 rounded-full uppercase tracking-wider">
          <Sparkles className="w-4 h-4 text-[#65a30d]" />
          <span>مجالات التعلم والتطبيق العملي</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-slate-950 font-heading">
          مجالات التعلم بالتطبيق العملي المباشر
        </h2>
        <p className="text-base sm:text-lg text-slate-600 font-body">
          كل مجال مصمم لتتعلمه وتطبقه بيديك خطوة بخطوة مع المرافقة المستمرة.
        </p>
      </div>

      {/* Grid of Learning Areas Images */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-stretch">
        {COURSE_MODULES.map((module) => {
          const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
            module.whatsappMessage || `السلام عليكم، أريد الاستفسار والتسجيل في دورة "${module.title}" بسعر ${module.price} درهم`
          )}`;

          return (
            <div
              key={module.id}
              className="bg-white rounded-3xl border border-slate-200/90 hover:border-[#d4af37] transition-all duration-300 shadow-md hover:shadow-2xl flex flex-col group overflow-hidden"
            >
              
              {/* Pure Authentic Image Container - Kept literally as provided */}
              <div 
                className="p-4 sm:p-6 bg-gradient-to-b from-slate-50/80 to-white flex items-center justify-center flex-grow cursor-pointer"
                onClick={() => onOpenOrderModal(module.id)}
              >
                <div className="w-full aspect-square rounded-2xl overflow-hidden bg-white shadow-xs border border-slate-100 flex items-center justify-center group-hover:scale-[1.02] transition-transform duration-300">
                  <img
                    src={module.imageUrl}
                    alt={module.title}
                    className="w-full h-full object-contain p-2 select-none"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Action & Price Bar underneath the image */}
              <div className="p-5 sm:p-6 bg-slate-50/70 border-t border-slate-100 flex flex-col gap-4">
                
                {/* Specific Price Badge with عوض inside the box underneath the price */}
                <div className="flex flex-col items-center justify-center bg-amber-500/10 border-2 border-[#d4af37]/60 p-3.5 rounded-2xl text-center shadow-xs">
                  <div className="text-[11px] font-extrabold text-slate-600 font-heading mb-1">
                    السعر المحدد:
                  </div>
                  <div className="flex items-baseline justify-center gap-1.5">
                    <span className="text-3xl font-black text-amber-950 font-mono-num">
                      {module.price}
                    </span>
                    <span className="text-sm font-black text-amber-900 font-heading">
                      درهم
                    </span>
                  </div>
                  {module.originalPrice && module.originalPrice > module.price && (
                    <div className="mt-1.5 pt-1.5 border-t border-[#d4af37]/30 w-full text-center">
                      <span className="inline-block bg-white/90 border border-amber-300 text-slate-600 text-xs font-bold px-2.5 py-0.5 rounded-md font-mono-num shadow-2xs">
                        عوض <span className="line-through text-slate-400">{module.originalPrice} درهم</span>
                      </span>
                    </div>
                  )}
                </div>

                {/* WhatsApp & Facebook Contact Buttons */}
                <div className="grid grid-cols-2 gap-2.5">
                  {/* WhatsApp Button */}
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="تواصل معنا عبر واتساب"
                    className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white py-3.5 px-3 rounded-xl text-xs sm:text-sm font-bold shadow-xs hover:shadow-md transition-all active:scale-95"
                  >
                    <MessageCircle className="w-4 h-4 fill-white shrink-0" />
                    <span>واتساب</span>
                  </a>

                  {/* Facebook Button */}
                  <a
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="تواصل معنا عبر صفحة فيسبوك"
                    className="flex items-center justify-center gap-2 bg-[#1877F2] hover:bg-[#166fe5] text-white py-3.5 px-3 rounded-xl text-xs sm:text-sm font-bold shadow-xs hover:shadow-md transition-all active:scale-95"
                  >
                    <Facebook className="w-4 h-4 fill-white shrink-0" />
                    <span>فيسبوك</span>
                  </a>
                </div>

                {/* Direct Registration CTA */}
                <button
                  type="button"
                  onClick={() => onOpenOrderModal(module.id)}
                  className="w-full bg-slate-900 hover:bg-black text-amber-300 py-3 rounded-xl text-xs font-bold transition-all shadow-xs hover:shadow flex items-center justify-center gap-2 cursor-pointer active:scale-98"
                >
                  <span>تسجيل وحجز مقعد فوري</span>
                </button>

              </div>

            </div>
          );
        })}
      </div>

      {/* Bottom Promo Note */}
      <div className="mt-12 p-5 rounded-2xl bg-gradient-to-r from-amber-50 via-lime-50 to-amber-50 border border-amber-200/80 text-center max-w-3xl mx-auto shadow-xs">
        <p className="text-sm font-bold text-slate-800 font-heading">
          ✨ مرافقة وتطبيق عملي خطوة بخطوة - تواصل معنا مباشرة عبر واتساب أو فيسبوك للبدء فوراً.
        </p>
      </div>

    </section>
  );
};
