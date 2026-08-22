import React from 'react';
import { DISPLAY_PHONE, WHATSAPP_NUMBER } from '../data/academyData';
import { Shield, FileText, Database, Cookie, UserCheck, MessageCircle } from 'lucide-react';

export const PrivacyScreen: React.FC = () => {
  return (
    <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-12 animate-in fade-in duration-300">
      
      {/* Header (Matching Image 3.jpeg) */}
      <div className="text-center space-y-4">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-[#fed65b]/30 border border-[#fed65b] flex items-center justify-center text-slate-900">
          <Shield className="w-7 h-7 text-slate-900" />
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-950 font-heading">
          سياسة الخصوصية
        </h1>
        <p className="text-base sm:text-lg text-slate-600 font-body leading-relaxed max-w-2xl mx-auto">
          نحن في أكاديمية عشاق التجارة الإلكترونية بالتطبيق نلتزم بحماية خصوصيتك وضمان سرية بياناتك الشخصية.
        </p>
      </div>

      {/* Main Privacy Card (Matching Image 3.jpeg) */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-md border border-slate-200 space-y-10 text-right">
        
        {/* Section 1: جمع المعلومات */}
        <div className="space-y-3 pb-8 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-800 shrink-0">
              <FileText className="w-5 h-5 text-slate-700" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-heading">
              جمع المعلومات
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 font-body leading-relaxed">
            نحن نقوم بجمع المعلومات التي تقدمها لنا طواعية عند التسجيل في المنصة، أو الاشتراك في نشرتنا البريدية، أو التواصل معنا. قد تشمل هذه المعلومات اسمك، عنوان بريدك الإلكتروني، رقم هاتفك، وأي تفاصيل أخرى تقرر مشاركتها معنا.
          </p>
          <p className="text-sm sm:text-base text-slate-600 font-body leading-relaxed">
            بالإضافة إلى ذلك، نجمع تلقائياً معلومات معينة حول جهازك وتفاعلك مع موقعنا، مثل عنوان IP الخاص بك، ونوع المتصفح، والصفحات التي تزورها، لغرض تحسين تجربة المستخدم وتحليل أداء الموقع.
          </p>
        </div>

        {/* Section 2: استخدام البيانات */}
        <div className="space-y-4 pb-8 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-800 shrink-0">
              <Database className="w-5 h-5 text-slate-700" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-heading">
              استخدام البيانات
            </h2>
          </div>
          <ul className="space-y-2.5 text-sm sm:text-base text-slate-600 font-body pr-2 list-disc list-inside leading-relaxed">
            <li>توفير وصيانة وتحسين خدماتنا التعليمية.</li>
            <li>معالجة المعاملات وإرسال الإشعارات المتعلقة بها.</li>
            <li>التواصل معك لتقديم الدعم الفني وتحديثات المنصة.</li>
            <li>تخصيص المحتوى التعليمي وفقاً لاهتماماتك.</li>
            <li>الامتثال للمتطلبات القانونية والتنظيمية.</li>
          </ul>
        </div>

        {/* Section 3: ملفات تعريف الارتباط (Cookies) */}
        <div className="space-y-3 pb-8 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-800 shrink-0">
              <Cookie className="w-5 h-5 text-slate-700" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-heading">
              ملفات تعريف الارتباط (Cookies)
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 font-body leading-relaxed">
            نستخدم ملفات تعريف الارتباط وتقنيات التتبع المماثلة لتتبع نشاطك على منصتنا والاحتفاظ ببعض المعلومات. ملفات تعريف الارتباط هي ملفات تحتوي على كمية صغيرة من البيانات التي قد تتضمن معرفاً فريداً مجهول الهوية.
          </p>
          <p className="text-sm sm:text-base text-slate-600 font-body leading-relaxed">
            يمكنك توجيه المتصفح الخاص بك لرفض جميع ملفات تعريف الارتباط أو الإشارة إلى وقت إرسال ملف تعريف الارتباط. ومع ذلك، إذا كنت لا تقبل ملفات تعريف الارتباط، فقد لا تتمكن من استخدام بعض أجزاء من خدمتنا.
          </p>
        </div>

        {/* Section 4: حقوق المستخدم */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-800 shrink-0">
              <UserCheck className="w-5 h-5 text-slate-700" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-heading">
              حقوق المستخدم
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 font-body leading-relaxed">
            لديك الحق في الوصول إلى معلوماتك الشخصية التي نحتفظ بها، وتحديثها، أو طلب حذفها. إذا كنت ترغب في ممارسة أي من هذه الحقوق، يرجى التواصل معنا عبر معلومات الاتصال المقدمة أدناه.
          </p>
          
          {/* WhatsApp Direct Contact Block matching Image 3 */}
          <div className="pt-6">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="font-bold text-slate-800 text-base">
                للتواصل والاستفسار المباشر عبر واتساب
              </span>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('السلام عليكم، لدي استفسار بخصوص سياسة الخصوصية وبيانات الحساب')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#20bd5a] text-white px-5 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>محادثة واتساب فورية</span>
              </a>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
