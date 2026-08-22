import React from 'react';
import { Target, Eye, BookOpen, Sparkles, Wrench, TrendingUp, CheckCircle, MessageCircle, Facebook } from 'lucide-react';
import { WHATSAPP_NUMBER, FACEBOOK_URL } from '../data/academyData';

interface AboutScreenProps {
  onOpenOrderModal: () => void;
}

export const AboutScreen: React.FC<AboutScreenProps> = ({ onOpenOrderModal }) => {
  return (
    <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16 animate-in fade-in duration-300">
      
      {/* Top Hero Section */}
      <div className="text-center max-w-4xl mx-auto space-y-4">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-950 font-heading leading-tight">
          نحن نصنع قادة التجارة الإلكترونية غداً
        </h1>
        <p className="text-base sm:text-lg text-slate-600 font-body leading-relaxed max-w-3xl mx-auto">
          أكاديمية النخبة الأولى في المنطقة، نسعى لتمكين رواد الأعمال الطموحين بأدوات ومعرفة عملية تحول الأفكار إلى إمبراطوريات رقمية ناجحة.
        </p>
      </div>

      {/* Main Grid: Mission, Vision & Story (Matching Image 1.jpeg) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column (In RTL: Left cards for Mission & Vision) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Mission Card (مهمتنا) */}
          <div className="bg-[#0f172a] text-white p-7 rounded-2xl shadow-md border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold font-heading text-white">مهمتنا</h2>
              <div className="w-10 h-10 rounded-xl bg-amber-400/20 flex items-center justify-center text-amber-400">
                <Target className="w-6 h-6" />
              </div>
            </div>
            <p className="text-sm text-slate-300 font-body leading-relaxed">
              تزويد الأفراد بالمهارات التقنية والاستراتيجيات المبتكرة اللازمة لبناء وتنمية أعمال تجارة إلكترونية مستدامة ومربحة في سوق دائم التطور.
            </p>
          </div>

          {/* Vision Card (رؤيتنا) */}
          <div className="bg-white p-7 rounded-2xl shadow-md border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold font-heading text-slate-900">رؤيتنا</h2>
              <div className="w-10 h-10 rounded-xl bg-lime-100 flex items-center justify-center text-[#65a30d]">
                <Eye className="w-6 h-6" />
              </div>
            </div>
            <p className="text-sm text-slate-600 font-body leading-relaxed">
              أن نكون المرجع الأول والمنصة الرائدة في التعليم العملي للتجارة الإلكترونية في الشرق الأوسط، ونصنع جيلاً جديداً من القادة الرقميين.
            </p>
          </div>

          {/* Stats Box */}
          <div className="bg-amber-500/10 p-6 rounded-2xl border border-amber-300/60 space-y-3">
            <div className="flex items-center gap-2 text-amber-950 font-bold text-sm">
              <Sparkles className="w-4 h-4 text-amber-700" />
              <span>أرقام وإحصائيات الأكاديمية</span>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2 font-mono-num text-right">
              <div>
                <div className="text-2xl font-black text-slate-950">+1,450</div>
                <div className="text-xs text-slate-600">طالب وخريج نشط</div>
              </div>
              <div>
                <div className="text-2xl font-black text-[#65a30d]">96%</div>
                <div className="text-xs text-slate-600">نسبة نجاح المشاريع</div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column (Our Story / قصتنا with Workspace photo) */}
        <div className="lg:col-span-8 bg-white p-8 rounded-3xl shadow-md border border-slate-200 space-y-6">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-800">
              <BookOpen className="w-6 h-6" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 font-heading">
              قصتنا
            </h2>
          </div>

          <p className="text-base text-slate-700 font-body leading-relaxed">
            بدأت رحلتنا من إدراك فجوة حقيقية في سوق التجارة الإلكترونية العربي: الكثير من النظرية، والقليل من التطبيق العملي. أسسنا "أكاديمية عشاق التجارة الإلكترونية بالتطبيق" لتكون الجسر الذي يربط بين الطموح والنجاح الملموس. نحن لسنا مجرد منصة تعليمية، بل مجتمع متكامل يدعم رواد الأعمال في كل خطوة، من اختيار المنتج الأول وحتى توسيع نطاق العمليات عالمياً.
          </p>

          {/* Featured Workspace / Laptop Illustration representation */}
          <div className="relative rounded-2xl overflow-hidden shadow-lg border border-slate-200 bg-slate-900 group">
            <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-gradient-to-tr from-slate-900 via-slate-800 to-slate-700 flex items-center justify-center p-6 text-white">
              
              {/* Decorative Workspace Graphic Element */}
              <div className="w-full max-w-xl bg-slate-950/80 backdrop-blur-md rounded-xl p-5 border border-slate-700 shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500"></span>
                    <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                    <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                    <span className="text-xs text-slate-400 font-mono-num mr-2">منصة_عشاق_التجارة_العملية.app</span>
                  </div>
                  <span className="text-xs text-[#84cc16] font-bold">لوحة تحكم المتجر النشط</span>
                </div>

                <div className="grid grid-cols-3 gap-3 font-mono-num text-center">
                  <div className="bg-slate-900/90 p-3 rounded-lg border border-slate-800">
                    <div className="text-xs text-slate-400">إجمالي المبيعات</div>
                    <div className="text-base sm:text-lg font-black text-amber-400">48,250 DH</div>
                  </div>
                  <div className="bg-slate-900/90 p-3 rounded-lg border border-slate-800">
                    <div className="text-xs text-slate-400">الطلبيات المؤكدة</div>
                    <div className="text-base sm:text-lg font-black text-emerald-400">312 طلبية</div>
                  </div>
                  <div className="bg-slate-900/90 p-3 rounded-lg border border-slate-800">
                    <div className="text-xs text-slate-400">عائد الإعلانات (ROAS)</div>
                    <div className="text-base sm:text-lg font-black text-blue-400">4.8X</div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                  <span className="flex items-center gap-1.5 text-slate-300">
                    <CheckCircle className="w-4 h-4 text-[#84cc16]" />
                    متابعة مباشرة خطوة بخطوة للطلبة
                  </span>
                  <span className="text-amber-300 font-bold">تطبيق فعلي 100%</span>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>

      {/* Core Values Section */}
      <div className="space-y-8 pt-4">
        
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 font-heading">
            قيمنا الأساسية
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-body">
            الركائز التي نبني عليها كل تجربة تعليمية
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Value 1: الجودة الفائقة */}
          <div className="bg-white p-8 rounded-2xl border border-slate-200 hover:border-amber-400 transition-all text-center space-y-4 shadow-xs">
            <div className="w-16 h-16 mx-auto rounded-full bg-slate-100 flex items-center justify-center text-slate-800">
              <Sparkles className="w-8 h-8 text-slate-700" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 font-heading">
              الجودة الفائقة
            </h3>
            <p className="text-sm text-slate-600 font-body leading-relaxed">
              محتوى مصمم بعناية فائقة، يُحدث بانتظام ليعكس أحدث التوجهات، لنضمن لك تجربة تعليمية لا تضاهى.
            </p>
          </div>

          {/* Value 2: التطبيق العملي */}
          <div className="bg-white p-8 rounded-2xl border-2 border-[#fed65b] transition-all text-center space-y-4 shadow-md">
            <div className="w-16 h-16 mx-auto rounded-full bg-amber-100 flex items-center justify-center text-amber-800">
              <Wrench className="w-8 h-8 text-amber-800" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 font-heading">
              التطبيق العملي
            </h3>
            <p className="text-sm text-slate-600 font-body leading-relaxed">
              نتجاوز النظريات إلى التطبيق المباشر. تتعلم لتبني، وتتدرب لتنفذ، لتخرج بنتائج ملموسة من اليوم الأول.
            </p>
          </div>

          {/* Value 3: النجاح المستدام */}
          <div className="bg-white p-8 rounded-2xl border border-slate-200 hover:border-amber-400 transition-all text-center space-y-4 shadow-xs">
            <div className="w-16 h-16 mx-auto rounded-full bg-slate-100 flex items-center justify-center text-slate-800">
              <TrendingUp className="w-8 h-8 text-slate-700" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 font-heading">
              النجاح المستدام
            </h3>
            <p className="text-sm text-slate-600 font-body leading-relaxed">
              هدفنا ليس فقط إطلاق متجرك، بل تزويدك بالاستراتيجيات التي تضمن نموه واستمراريته في الأسواق التنافسية.
            </p>
          </div>

        </div>

      </div>

      {/* Call to action at bottom */}
      <div className="bg-[#0f172a] text-white rounded-3xl p-8 sm:p-12 text-center space-y-6 max-w-4xl mx-auto shadow-xl">
        <h3 className="text-2xl sm:text-3xl font-black text-white font-heading">
          انضم إلينا اليوم وابدأ في بناء مشروعك التجاري الحقيقي
        </h3>
        <p className="text-slate-300 max-w-xl mx-auto text-sm sm:text-base">
          لا تنتظر أكثر. احصل على البرنامج الشامل بـ 1000 درهم فقط وابدأ التطبيق الفعلي الآن.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={onOpenOrderModal}
            className="w-full sm:w-auto bg-[#d4af37] hover:bg-[#c59e2b] text-slate-950 font-black px-8 py-4 rounded-xl text-base shadow-lg transition-all cursor-pointer"
          >
            سجل في الدفعة الحالية
          </button>
          
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-[#1877F2] hover:bg-[#166fe5] text-white font-bold px-6 py-4 rounded-xl text-sm flex items-center justify-center gap-2 shadow-lg transition-all"
          >
            <Facebook className="w-4 h-4 fill-white" />
            <span>صفحتنا على فيسبوك</span>
          </a>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('السلام عليكم، أريد معرفة المزيد عن أكاديمية عشاق التجارة الإلكترونية')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold px-6 py-4 rounded-xl text-sm flex items-center justify-center gap-2 shadow-lg transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>تواصل عبر واتساب</span>
          </a>
        </div>
      </div>

    </div>
  );
};
