import React from 'react';
import { WHATSAPP_NUMBER, FACEBOOK_URL } from '../data/academyData';
import { MessageCircle, Facebook } from 'lucide-react';

export const WhatsAppFloat: React.FC = () => {
  return (
    <div className="fixed bottom-6 left-6 z-40 flex items-center gap-2.5">
      {/* Floating Facebook Button */}
      <a
        href={FACEBOOK_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="صفحتنا على فيسبوك"
        title="صفحتنا الرسمية على فيسبوك"
        className="group relative flex items-center justify-center bg-[#1877F2] hover:bg-[#166fe5] text-white w-12 h-12 rounded-full shadow-2xl hover:shadow-blue-500/30 transition-all transform hover:scale-105 active:scale-95"
      >
        <Facebook className="w-6 h-6 fill-white shrink-0" />
      </a>

      {/* Floating WhatsApp Button - Icon Only as requested */}
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('السلام عليكم، أحتاج مساعدة واستفسار حول دورة عشاق التجارة الإلكترونية بالتطبيق')}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="محادثة واتساب مباشرة"
        title="تواصل مباشر عبر واتساب"
        className="group relative flex items-center justify-center bg-[#25D366] hover:bg-[#20bd5a] text-white w-14 h-14 rounded-full shadow-2xl hover:shadow-emerald-500/30 transition-all transform hover:scale-105 active:scale-95"
      >
        {/* Pulse ring */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-30 animate-ping pointer-events-none"></span>
        
        <MessageCircle className="w-7 h-7 fill-white shrink-0" />
      </a>
    </div>
  );
};
