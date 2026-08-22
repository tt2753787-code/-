import React, { useState } from 'react';
import { ScreenType } from '../types';
import { WHATSAPP_NUMBER, FACEBOOK_URL, BUNDLE_PRICE, ORIGINAL_BUNDLE_PRICE } from '../data/academyData';
import { MessageCircle, Facebook, Menu, X, Sparkles } from 'lucide-react';
import { AcademyLogo } from './AcademyLogo';

interface NavbarProps {
  currentScreen: ScreenType;
  onNavigate: (screen: ScreenType) => void;
  onOpenOrderModal: (moduleId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentScreen,
  onNavigate,
  onOpenOrderModal
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems: { id: ScreenType; label: string }[] = [
    { id: 'home', label: 'الرئيسية' },
    { id: 'about', label: 'من نحن' },
    { id: 'contact', label: 'اتصل بنا' },
    { id: 'privacy', label: 'سياسة الخصوصية' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs transition-all">
      {/* Top micro bar for high value promotion */}
      <div className="bg-[#0f172a] text-white text-xs py-1.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-xs">
          <div className="flex items-center gap-2 text-slate-300">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>التسجيل مفتوح الآن للدفعة الجديدة بالتطبيق العملي والمرافقة المباشرة</span>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium">
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-blue-400 hover:text-blue-300 transition-colors"
            >
              <Facebook className="w-3.5 h-3.5 fill-blue-400" />
              <span>صفحتنا على فيسبوك</span>
            </a>
            <span className="text-slate-600">|</span>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('السلام عليكم، أريد الاستفسار عن دورة عشاق التجارة الإلكترونية بالتطبيق')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-emerald-400" />
              <span>تواصل مباشر عبر واتساب</span>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo & Name strictly framed inside rounded border container */}
          <div 
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 cursor-pointer group select-none bg-slate-900 border-2 border-amber-400 px-3 py-1.5 rounded-xl shadow-sm hover:border-amber-300 transition-colors max-w-full"
            id="nav-brand"
          >
            <AcademyLogo size={36} className="group-hover:scale-105 transition-transform shrink-0" />
            <div className="flex flex-col min-w-0">
              <span className="text-xs sm:text-sm md:text-base font-black text-amber-300 tracking-tight font-heading leading-tight">
                عشاق التجارة الإلكترونية
              </span>
              <span className="text-[10px] sm:text-xs font-bold text-lime-400 tracking-wider font-heading">
                أكاديمية التطبيق والمرافقة المباشرة
              </span>
            </div>
          </div>

          {/* Navigation Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-8 text-base font-semibold">
            {navItems.map((item) => {
              const isActive = currentScreen === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => onNavigate(item.id)}
                  className={`relative py-2 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-black font-extrabold'
                      : 'text-slate-600 hover:text-slate-950 font-medium'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 right-0 left-0 h-[3px] bg-[#d4af37] rounded-full shadow-xs"></span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Trailing Actions & Promo Pill */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Offer Pill */}
            <div 
              onClick={() => onOpenOrderModal()}
              className="hidden lg:flex items-center gap-2 bg-[#fed65b]/30 hover:bg-[#fed65b]/50 border border-[#fed65b] text-slate-900 px-3.5 py-1.5 rounded-full text-xs font-bold font-mono-num cursor-pointer transition-all hover:scale-[1.02]"
              title="انقر للاستفادة من العرض"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-700" />
              <span>بـ {BUNDLE_PRICE} درهم فقط</span>
            </div>

            {/* Facebook Button (Beside WhatsApp) */}
            <a
              id="nav-facebook-btn"
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              title="زيارة صفحتنا الرسمية على فيسبوك"
              className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-[#1877F2] hover:bg-[#166fe5] text-white shadow-xs hover:shadow-md transition-all transform active:scale-95"
            >
              <Facebook className="w-5 h-5 fill-white" />
            </a>

            {/* WhatsApp CTA Button */}
            <a
              id="nav-whatsapp-btn"
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('السلام عليكم، أريد الاستفسار عن دورة عشاق التجارة الإلكترونية بالتطبيق')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-4 py-2.5 rounded-full text-sm font-bold shadow-xs hover:shadow-md transition-all transform active:scale-95"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>واتساب</span>
            </a>

            {/* Fast Order / Enroll Button */}
            <button
              onClick={() => onOpenOrderModal()}
              className="bg-[#111827] hover:bg-black text-[#fed65b] px-4 py-2.5 rounded-lg text-sm font-bold shadow-xs hover:shadow transition-all active:scale-95 cursor-pointer"
            >
              اشترك الآن
            </button>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-slate-700 hover:text-black rounded-lg hover:bg-slate-100 transition-colors"
              aria-label="القائمة"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-2">
          <div className="bg-amber-50 p-3 rounded-lg border border-amber-200 text-xs font-bold text-slate-800 text-center font-mono-num mb-2">
            عرض خاص: الباقة كاملة بـ {BUNDLE_PRICE} درهم بدلاً من {ORIGINAL_BUNDLE_PRICE} درهم
          </div>

          <div className="flex flex-col space-y-2">
            {navItems.map((item) => {
              const isActive = currentScreen === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full text-right px-4 py-2.5 rounded-lg text-base font-bold transition-colors ${
                    isActive
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                onOpenOrderModal();
                setIsMobileMenuOpen(false);
              }}
              className="w-full bg-[#d4af37] text-slate-950 font-bold py-3 rounded-lg text-sm text-center shadow-xs"
            >
              اشترك في الباقة الكاملة
            </button>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#1877F2] text-white font-bold py-3 rounded-lg text-xs flex items-center justify-center gap-1.5"
              >
                <Facebook className="w-4 h-4 fill-white" />
                <span>صفحة فيسبوك</span>
              </a>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('السلام عليكم، أريد الاستفسار عن دورة عشاق التجارة الإلكترونية بالتطبيق')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] text-white font-bold py-3 rounded-lg text-xs flex items-center justify-center gap-1.5"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>تواصل واتساب</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
