import React from 'react';
import { CourseModule } from '../types';
import { WHATSAPP_NUMBER, FACEBOOK_URL } from '../data/academyData';
import { X, Sparkles, MessageCircle, Facebook } from 'lucide-react';

interface ModuleDetailModalProps {
  module: CourseModule | null;
  onClose: () => void;
  onEnroll: (moduleId: string) => void;
}

export const ModuleDetailModal: React.FC<ModuleDetailModalProps> = ({
  module,
  onClose,
  onEnroll
}) => {
  if (!module) return null;

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    module.whatsappMessage || `السلام عليكم، أريد الاستفسار والتسجيل في دورة "${module.title}" بسعر ${module.price} درهم`
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div 
        className="relative bg-white w-full max-w-xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8 text-right max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Modal Header */}
        <div className="relative bg-slate-950 text-white p-6 flex-shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 left-4 p-2 text-slate-300 hover:text-white bg-white/10 rounded-full hover:bg-white/20 transition-colors cursor-pointer"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase tracking-wider mb-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>مجال التعلم بالتطبيق العملي المباشر</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-white font-heading">
            {module.title}
          </h2>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-6 sm:p-8 space-y-6 overflow-y-auto flex-grow">
          
          {/* Authentic Image Container */}
          <div className="w-full aspect-square max-w-sm mx-auto rounded-2xl overflow-hidden bg-slate-50 p-2 border border-slate-200 shadow-inner flex items-center justify-center">
            <img
              src={module.imageUrl}
              alt={module.title}
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Description */}
          <p className="text-sm text-slate-700 leading-relaxed font-body text-center bg-slate-50 p-4 rounded-xl border border-slate-200">
            {module.description}
          </p>

          {/* Pricing Highlight with عوض underneath inside the box */}
          <div className="flex flex-col items-center justify-center bg-amber-500/10 border-2 border-[#d4af37]/60 p-4 rounded-2xl text-center shadow-xs">
            <span className="text-xs font-bold text-slate-700 font-heading mb-1">السعر المحدد:</span>
            <div className="flex items-baseline justify-center gap-1.5 font-mono-num">
              <span className="text-3xl sm:text-4xl font-black text-amber-950">{module.price}</span>
              <span className="text-sm font-bold text-amber-900 font-heading">درهم مغربي</span>
            </div>
            {module.originalPrice && module.originalPrice > module.price && (
              <div className="mt-2 pt-1.5 border-t border-[#d4af37]/30 w-full text-center">
                <span className="inline-block bg-white/90 border border-amber-300 text-slate-600 text-xs font-bold px-3 py-0.5 rounded-md font-mono-num shadow-2xs">
                  عوض <span className="line-through text-slate-400">{module.originalPrice} درهم</span>
                </span>
              </div>
            )}
          </div>

        </div>

        {/* Modal Bottom Actions */}
        <div className="p-6 bg-slate-50 border-t border-slate-200 flex flex-col gap-3 flex-shrink-0">
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white py-3.5 px-4 rounded-xl text-sm font-bold shadow-xs hover:shadow transition-all"
            >
              <MessageCircle className="w-5 h-5 fill-white" />
              <span>تواصل عبر واتساب</span>
            </a>

            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#1877F2] hover:bg-[#166fe5] text-white py-3.5 px-4 rounded-xl text-sm font-bold shadow-xs hover:shadow transition-all"
            >
              <Facebook className="w-5 h-5 fill-white" />
              <span>صفحة فيسبوك</span>
            </a>
          </div>

          <button
            onClick={() => {
              onClose();
              onEnroll(module.id);
            }}
            className="w-full bg-slate-900 hover:bg-black text-amber-300 py-3.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>تسجيل فوري في هذا المجال</span>
          </button>
        </div>

      </div>
    </div>
  );
};
