import React from 'react';
import { BUNDLE_PRICE, ORIGINAL_BUNDLE_PRICE, WHATSAPP_NUMBER, FACEBOOK_URL, HANDS_BG_IMAGE } from '../data/academyData';
import { Sparkles, MessageCircle, Facebook, ShieldCheck, Flame } from 'lucide-react';

interface BundleBannerProps {
  onOpenOrderModal: () => void;
}

export const BundleBanner: React.FC<BundleBannerProps> = ({ onOpenOrderModal }) => {
  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-50 via-white to-amber-100/70 border-2 border-[#fed65b] shadow-md p-6 sm:p-10 text-center">
        
        {/* Subtle background watermark */}
        <div className="absolute -right-10 -bottom-10 w-64 h-64 opacity-10 pointer-events-none select-none">
          <img
            src={HANDS_BG_IMAGE}
            alt=""
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Subtle decorative badges */}
        <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-950 px-4 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider mb-3">
          <Flame className="w-4 h-4 text-amber-600 animate-bounce" />
          <span>العرض الذهبي الشامل بالتطبيق العملي</span>
        </div>

        {/* Main Headline with framed price box */}
        <div className="max-w-2xl mx-auto mb-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-950 font-heading mb-3">
            الباقة رقم واحد في المغرب
          </h2>
          
          <div className="inline-flex flex-col items-center justify-center bg-slate-950 text-white border-2 border-[#d4af37] px-6 py-3 rounded-2xl shadow-md my-1">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-black text-[#fed65b] font-mono-num">
                {BUNDLE_PRICE}
              </span>
              <span className="text-sm sm:text-base font-black text-amber-200 font-heading">
                درهم فقط
              </span>
            </div>
            <div className="mt-1 pt-1 border-t border-white/20 w-full text-center">
              <span className="text-xs sm:text-sm text-slate-300 font-bold font-mono-num">
                عوض <span className="line-through text-slate-400">{ORIGINAL_BUNDLE_PRICE} درهم</span>
              </span>
            </div>
          </div>
        </div>

        {/* Subtitle */}
        <p className="text-base sm:text-xl font-bold text-[#65a30d] font-heading mb-6 max-w-2xl mx-auto">
          تشمل فيديوهات إشهارية، متجر إلكتروني كامل ومحترف، وإطلاق الإعلانات باحترافية مع المرافقة المستمرة
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-2xl mx-auto relative z-10">
          <button
            onClick={onOpenOrderModal}
            className="w-full sm:w-auto flex-1 bg-[#d4af37] hover:bg-[#c59e2b] text-slate-950 px-7 py-3.5 rounded-xl font-black text-base shadow-md hover:shadow-lg transition-all transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-5 h-5 text-slate-950" />
            <span>اشترك في الباقة رقم واحد في المغرب ({BUNDLE_PRICE} DH)</span>
          </button>

          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            title="تواصل عبر فيسبوك"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#1877F2] hover:bg-[#166fe5] text-white px-5 py-3.5 rounded-xl font-bold text-sm shadow-xs hover:shadow-md transition-all active:scale-95"
          >
            <Facebook className="w-5 h-5 fill-white" />
            <span>فيسبوك</span>
          </a>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('السلام عليكم، أريد الاستفادة من عرض الباقة رقم واحد في المغرب بـ 1000 درهم عوض 12000 درهم')}`}
            target="_blank"
            rel="noopener noreferrer"
            title="طلب فوري عبر واتساب"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-5 py-3.5 rounded-xl font-bold text-sm shadow-xs hover:shadow-md transition-all active:scale-95"
          >
            <MessageCircle className="w-5 h-5 fill-white" />
            <span>واتساب</span>
          </a>
        </div>

        {/* Guarantee micro text */}
        <div className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-600 mt-4 relative z-10">
          <ShieldCheck className="w-4 h-4 text-[#84cc16]" />
          <span>وصول فوري + مرافقة وتطبيق عملي مستمر</span>
        </div>

      </div>
    </section>
  );
};
