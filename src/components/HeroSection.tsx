import React from 'react';
import { BUNDLE_PRICE, ORIGINAL_BUNDLE_PRICE, WHATSAPP_NUMBER, FACEBOOK_URL } from '../data/academyData';
import { ArrowDown, Sparkles, MessageCircle, Facebook } from 'lucide-react';

interface HeroSectionProps {
  onOpenOrderModal: () => void;
  onScrollToModules: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenOrderModal,
  onScrollToModules
}) => {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white py-12 md:py-18 border-b-4 border-amber-400">
      
      {/* Decorative ambient background glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -z-0"></div>
      <div className="absolute top-1/3 left-10 w-80 h-80 bg-lime-400/10 rounded-full blur-3xl pointer-events-none -z-0"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center space-y-6">
        
        {/* Main Headline */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white font-heading leading-[1.25] tracking-tight">
          هنا غاتخدم بيديك <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-l from-amber-300 via-yellow-200 to-lime-300">
            كلشي بالتطبيق العملي المباشر
          </span>
        </h1>

        {/* Darija Catchphrase Highlight Box */}
        <div className="p-6 sm:p-8 md:p-10 rounded-3xl bg-amber-500/20 border-2 border-amber-400/50 w-full max-w-4xl backdrop-blur-md shadow-2xl">
          <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-amber-200 font-heading leading-tight tracking-tight">
            "باش عرفت انك غاتعلم من عندي؟ <span className="text-lime-400 font-extrabold">حيت غادي نخليك تخدم بيديك!</span>"
          </p>
        </div>

        {/* Action Buttons & Social Links */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2 w-full">
          <button
            id="hero-enroll-btn"
            onClick={onOpenOrderModal}
            className="bg-[#d4af37] hover:bg-[#c59e2b] text-slate-950 px-8 py-4 rounded-xl font-black text-base shadow-lg hover:shadow-amber-500/20 transition-all transform active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-5 h-5 text-slate-950" />
            <span>اشترك في الباقة رقم واحد في المغرب</span>
            <span className="bg-slate-950 text-amber-300 text-xs px-2.5 py-0.5 rounded-full font-mono-num font-bold">
              {BUNDLE_PRICE} DH
            </span>
          </button>

          <button
            id="hero-browse-modules-btn"
            onClick={onScrollToModules}
            className="bg-white/10 hover:bg-white/20 text-white border border-white/30 px-6 py-4 rounded-xl font-bold text-base transition-all flex items-center justify-center gap-2 cursor-pointer backdrop-blur-sm"
          >
            <span>تصفح مجالات التعلم</span>
            <ArrowDown className="w-4 h-4 text-lime-400" />
          </button>

          {/* Fast Social Icons */}
          <div className="flex items-center gap-2">
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              title="صفحتنا على فيسبوك"
              className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#1877F2] hover:bg-[#166fe5] text-white shadow-md hover:shadow-lg transition-all active:scale-95"
            >
              <Facebook className="w-6 h-6 fill-white" />
            </a>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('السلام عليكم، أريد الاستفسار عن الباقة رقم واحد في المغرب')}`}
              target="_blank"
              rel="noopener noreferrer"
              title="تواصل مباشر عبر واتساب"
              className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-md hover:shadow-lg transition-all active:scale-95"
            >
              <MessageCircle className="w-6 h-6 fill-white" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

