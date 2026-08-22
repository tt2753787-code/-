import React from 'react';
import { ScreenType } from '../types';
import { DISPLAY_PHONE, WHATSAPP_NUMBER, FACEBOOK_URL } from '../data/academyData';
import { MessageCircle, Facebook, Heart } from 'lucide-react';
import { AcademyLogo } from './AcademyLogo';

interface FooterProps {
  onNavigate: (screen: ScreenType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-black text-white border-t border-slate-800 pt-16 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Main Footer Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-10 border-b border-slate-800 text-center md:text-right">
          
          {/* Brand Info */}
          <div 
            onClick={() => onNavigate('home')} 
            className="flex flex-col md:flex-row items-center gap-4 cursor-pointer select-none group"
          >
            <AcademyLogo size={54} className="group-hover:scale-105 transition-transform" />
            <div className="space-y-1 text-center md:text-right">
              <span className="text-2xl font-black text-white font-heading block">
                عشاق التجارة الإلكترونية بالتطبيق
              </span>
              <span className="text-xs font-bold text-[#84cc16] tracking-wider block font-heading">
                أكاديمية التطبيق العملي والمرافقة المباشرة
              </span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <ul className="flex flex-wrap items-center justify-center gap-6 text-sm font-semibold text-slate-300">
            <li>
              <button 
                onClick={() => onNavigate('home')} 
                className="hover:text-[#fed65b] transition-colors cursor-pointer"
              >
                الرئيسية
              </button>
            </li>
            <li>
              <button 
                onClick={() => onNavigate('about')} 
                className="hover:text-[#fed65b] transition-colors cursor-pointer"
              >
                من نحن
              </button>
            </li>
            <li>
              <button 
                onClick={() => onNavigate('contact')} 
                className="hover:text-[#fed65b] transition-colors cursor-pointer"
              >
                اتصل بنا
              </button>
            </li>
            <li>
              <button 
                onClick={() => onNavigate('privacy')} 
                className="hover:text-[#fed65b] transition-colors cursor-pointer"
              >
                سياسة الخصوصية
              </button>
            </li>
            <li>
              <button 
                onClick={() => onNavigate('terms')} 
                className="hover:text-[#fed65b] transition-colors cursor-pointer"
              >
                الشروط والأحكام
              </button>
            </li>
          </ul>

          {/* Social CTAs: Facebook & WhatsApp */}
          <div className="flex items-center gap-3">
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              title="صفحتنا على فيسبوك"
              className="inline-flex items-center gap-2 bg-[#1877F2] hover:bg-[#166fe5] text-white px-4 py-2.5 rounded-full text-xs font-bold shadow-lg transition-all transform active:scale-95"
            >
              <Facebook className="w-4 h-4 fill-white" />
              <span>فيسبوك</span>
            </a>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('السلام عليكم، أريد التواصل مع فريق أكاديمية عشاق التجارة الإلكترونية')}`}
              target="_blank"
              rel="noopener noreferrer"
              title="تواصل معنا عبر واتساب"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-4 py-2.5 rounded-full text-xs font-bold shadow-lg transition-all transform active:scale-95"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>واتساب</span>
            </a>
          </div>

        </div>

        {/* Bottom Copyright and Slogan */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4 font-mono-num text-center">
          <p>© 2024 عشاق التجارة الإلكترونية بالتطبيق. جميع الحقوق محفوظة.</p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>صُنع بشغف لتمكين رواد الأعمال في العالم العربي</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          </div>
        </div>

      </div>
    </footer>
  );
};
