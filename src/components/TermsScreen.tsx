import React from 'react';
import { DISPLAY_PHONE, WHATSAPP_NUMBER } from '../data/academyData';
import { ShieldCheck, BookCheck, HelpCircle, CheckCircle } from 'lucide-react';

export const TermsScreen: React.FC = () => {
  return (
    <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-12 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-900">
          <BookCheck className="w-7 h-7 text-amber-900" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-950 font-heading">
          الشروط والأحكام
        </h1>
        <p className="text-base text-slate-600 font-body max-w-2xl mx-auto">
          المبادئ التوجيهية وشروط الاستفادة من البرامج التدريبية لأكاديمية عشاق التجارة الإلكترونية بالتطبيق.
        </p>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-md border border-slate-200 space-y-8 text-right">
        
        <div className="space-y-3 pb-6 border-b border-slate-100">
          <h2 className="text-xl font-bold text-slate-900 font-heading flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-[#84cc16]" />
            <span>1. طبيعة التدريب والمحتوى العملي</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-body leading-relaxed">
            جميع الدورات والمحاور المقدمة في الأكاديمية هي مواد تدريبية تطبيقية صممت بهدف تعليم الطالب كيفية إطلاق وإدارة متجره الإلكتروني بنفسه. يتعهد المتدرب بتطبيق التمارين العملية لتحقيق أقصى استفادة ممكنة.
          </p>
        </div>

        <div className="space-y-3 pb-6 border-b border-slate-100">
          <h2 className="text-xl font-bold text-slate-900 font-heading flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-[#84cc16]" />
            <span>2. حقوق الملكية الفكرية</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-body leading-relaxed">
            جميع الفيديوهات، الملفات، القوالب، والاستراتيجيات المرفقة بالبرنامج هي ملكية حصرية لأكاديمية عشاق التجارة الإلكترونية بالتطبيق. لا يحق للمتدرب إعادة بيعها أو نشرها أو مشاركتها مع أطراف ثالثة دون إذن كتابي مسبق.
          </p>
        </div>

        <div className="space-y-3 pb-6 border-b border-slate-100">
          <h2 className="text-xl font-bold text-slate-900 font-heading flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-[#84cc16]" />
            <span>3. المرافقة والدعم الفني</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-body leading-relaxed">
            يحصل المتدرب على مرافقة وإجابة على الاستفسارات عبر مجموعة وقنوات الواتساب الرسمية. يلتزم فريقنا بالرد على جميع الأسئلة المتعلقة بمحاور الدورة خلال أوقات العمل الرسمية.
          </p>
        </div>

        <div className="space-y-3 pb-6 border-b border-slate-100">
          <h2 className="text-xl font-bold text-slate-900 font-heading flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-[#84cc16]" />
            <span>4. العروض والأسعار</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-body leading-relaxed">
            العرض المخفض الحالي (1000 درهم للباقة الكاملة أو 500 درهم للمحور الفردي) هو عرض حصري ومحدود المقاعد للدفعة الحالية. يتم تفعيل الوصول الفوري بمجرد تأكيد عملية التسجيل.
          </p>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
          <div className="flex items-center gap-2 text-slate-800 font-bold text-sm">
            <ShieldCheck className="w-5 h-5 text-[#84cc16]" />
            <span>لأي استفسارات بخصوص الشروط تواصل معنا عبر واتساب</span>
          </div>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('السلام عليكم، لدي استفسار بخصوص شروط التسجيل')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] hover:bg-[#20bd5a] text-white px-4 py-2 rounded-lg text-xs font-bold transition-colors"
          >
            تواصل مع الإدارة
          </a>
        </div>

      </div>

    </div>
  );
};
