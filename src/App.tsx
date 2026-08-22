/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ScreenType, CourseModule } from './types';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BundleBanner } from './components/BundleBanner';
import { CourseModulesGrid } from './components/CourseModulesGrid';
import { AboutScreen } from './components/AboutScreen';
import { PrivacyScreen } from './components/PrivacyScreen';
import { ContactScreen } from './components/ContactScreen';
import { TermsScreen } from './components/TermsScreen';
import { Footer } from './components/Footer';
import { ModuleDetailModal } from './components/ModuleDetailModal';
import { OrderModal } from './components/OrderModal';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { BUNDLE_PRICE, ORIGINAL_BUNDLE_PRICE, WHATSAPP_NUMBER, FACEBOOK_URL, HANDS_BG_IMAGE } from './data/academyData';
import { Sparkles, MessageCircle, Facebook, ArrowUp } from 'lucide-react';


export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('home');
  const [selectedModule, setSelectedModule] = useState<CourseModule | null>(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [orderModuleId, setOrderModuleId] = useState<string | undefined>(undefined);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentScreen]);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenOrderModal = (moduleId?: string) => {
    setOrderModuleId(moduleId || 'bundle');
    setIsOrderModalOpen(true);
  };

  const handleScrollToModules = () => {
    if (currentScreen !== 'home') {
      setCurrentScreen('home');
      setTimeout(() => {
        const el = document.getElementById('course-modules-section');
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById('course-modules-section');
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fed65b] text-slate-900 font-body antialiased">
      
      {/* Top Navbar */}
      <Navbar
        currentScreen={currentScreen}
        onNavigate={(screen) => setCurrentScreen(screen)}
        onOpenOrderModal={handleOpenOrderModal}
      />

      {/* Main Content Area based on active screen */}
      <main className="flex-grow">
        {currentScreen === 'home' && (
          <div>
            {/* Hero Section */}
            <HeroSection
              onOpenOrderModal={() => handleOpenOrderModal('bundle')}
              onScrollToModules={handleScrollToModules}
            />

            {/* High-Value Bundle Promo Banner */}
            <BundleBanner
              onOpenOrderModal={() => handleOpenOrderModal('bundle')}
            />

            {/* 8 Course Modules Grid */}
            <CourseModulesGrid
              onSelectModule={(module) => setSelectedModule(module)}
              onOpenOrderModal={handleOpenOrderModal}
            />

            {/* Bottom CTA Section */}
            <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
              <div className="bg-white rounded-3xl border-2 border-slate-900 shadow-xl p-8 sm:p-12 text-center relative overflow-hidden">
                
                {/* Hands Logo Background Watermark */}
                <div className="absolute -left-12 -top-12 w-80 h-80 opacity-10 pointer-events-none select-none">
                  <img src={HANDS_BG_IMAGE} alt="" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                </div>
                <div className="absolute -right-12 -bottom-12 w-80 h-80 opacity-10 pointer-events-none select-none">
                  <img src={HANDS_BG_IMAGE} alt="" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                </div>

                <div className="max-w-3xl mx-auto space-y-6 relative z-10">
                  <div className="inline-flex items-center gap-2 bg-amber-100 border border-amber-300 text-amber-950 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider">
                    <Sparkles className="w-4 h-4 text-amber-700" />
                    <span>لا تفوت فرصة الانضمام للأكاديمية</span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-950 font-heading">
                    جاهز للبدء في رحلتك التجارية بالتطبيق الفعلي؟
                  </h2>

                  <p className="text-base sm:text-lg text-slate-700 font-body max-w-xl mx-auto leading-relaxed">
                    استفد من العرض الحصري الآن وانضم إلى الأكاديمية لبدء تطبيق المعرفة الحقيقية وتحقيق المبيعات والنتائج خطوة بخطوة.
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <button
                      onClick={() => handleOpenOrderModal('bundle')}
                      className="w-full sm:w-auto bg-[#d4af37] hover:bg-[#c59e2b] text-slate-950 px-10 py-4 rounded-xl font-black text-base shadow-lg hover:shadow-xl transition-all transform active:scale-95 cursor-pointer"
                    >
                      اشترك الآن بـ {BUNDLE_PRICE} درهم فقط
                    </button>

                    <a
                      href={FACEBOOK_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#1877F2] hover:bg-[#166fe5] text-white px-6 py-4 rounded-xl font-bold text-base shadow-md transition-all active:scale-95"
                    >
                      <Facebook className="w-5 h-5 fill-white" />
                      <span>صفحة فيسبوك</span>
                    </a>

                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('السلام عليكم، أريد التسجيل والاستفادة من عرض 1000 درهم')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-6 py-4 rounded-xl font-bold text-base shadow-md transition-all active:scale-95"
                    >
                      <MessageCircle className="w-5 h-5 fill-white" />
                      <span>واتساب مباشر</span>
                    </a>
                  </div>

                  <p className="text-xs text-slate-500 font-mono-num pt-2">
                    السعر الأصلي: {ORIGINAL_BUNDLE_PRICE} درهم | العرض متاح لعدد محدود من المقاعد
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {currentScreen === 'about' && (
          <AboutScreen
            onOpenOrderModal={() => handleOpenOrderModal('bundle')}
          />
        )}

        {currentScreen === 'privacy' && (
          <PrivacyScreen />
        )}

        {currentScreen === 'contact' && (
          <ContactScreen />
        )}

        {currentScreen === 'terms' && (
          <TermsScreen />
        )}
      </main>

      {/* Footer */}
      <Footer onNavigate={(screen) => setCurrentScreen(screen)} />

      {/* Floating Elements */}
      <WhatsAppFloat />

      {/* Back to top helper button */}
      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-40 bg-slate-900/90 hover:bg-black text-white p-3 rounded-full shadow-lg transition-all hover:scale-110 cursor-pointer"
          aria-label="الرجوع للأعلى"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Interactive Detail Modal for any Module */}
      <ModuleDetailModal
        module={selectedModule}
        onClose={() => setSelectedModule(null)}
        onEnroll={(modId) => {
          setSelectedModule(null);
          handleOpenOrderModal(modId);
        }}
      />

      {/* Fast Order / Registration Modal */}
      <OrderModal
        isOpen={isOrderModalOpen}
        initialModuleId={orderModuleId}
        onClose={() => setIsOrderModalOpen(false)}
      />

    </div>
  );
}

