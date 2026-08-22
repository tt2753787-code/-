import React, { useState } from 'react';
import { DISPLAY_PHONE, WHATSAPP_NUMBER, FACEBOOK_URL, FAQS } from '../data/academyData';
import { MessageCircle, Facebook, Phone, Mail, MapPin, Clock, Send, CheckCircle2, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export const ContactScreen: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('استفسار عن الدورة التدريبية');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    // Open WhatsApp with populated message
    const waText = `*طلب تواصل جديد من موقع عشاق التجارة*%0A%0A*الاسم:* ${encodeURIComponent(name)}%0A*الهاتف:* ${encodeURIComponent(phone)}%0A*الموضوع:* ${encodeURIComponent(subject)}%0A*الرسالة:* ${encodeURIComponent(message || 'أريد معرفة تفاصيل إضافية عن التدريب')}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`, '_blank');
    setIsSubmitted(true);
  };

  return (
    <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16 animate-in fade-in duration-300">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 bg-[#25D366]/10 text-[#128C7E] px-4 py-1.5 rounded-full text-xs font-bold font-mono-num">
          <Clock className="w-3.5 h-3.5" />
          <span>خدمة الرد السريع متاحة يومياً من 9:00 صباحاً حتى 10:00 مساءً</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-950 font-heading">
          تواصل مع فريق الأكاديمية
        </h1>
        <p className="text-base sm:text-lg text-slate-600 font-body">
          نحن هنا للإجابة على جميع تساؤلاتك ومساعدتك في اختيار المسار التدريبي الأنسب لأهدافك.
        </p>
      </div>

      {/* Main Grid: Direct Contacts + Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Direct WhatsApp & Facebook Info */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Social Direct Channels Card */}
          <div className="bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white p-7 rounded-3xl shadow-lg space-y-5 text-right">
            <div className="flex items-center justify-between">
              <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full font-bold">
                القنوات الأسرع للرد والمتابعة
              </span>
              <div className="flex items-center gap-2">
                <Facebook className="w-6 h-6 fill-white" />
                <MessageCircle className="w-7 h-7 fill-white" />
              </div>
            </div>

            <div className="space-y-1">
              <h2 className="text-2xl font-black font-heading">تواصل فوري ومباشر</h2>
              <p className="text-white/90 text-sm font-body">
                تواصل مباشرة مع المستشار التعليمي لحجز مقعدك أو متابعة آخر التحديثات والاستشارات.
              </p>
            </div>

            <div className="bg-black/20 p-4 rounded-2xl flex items-center justify-between text-sm font-bold">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5 fill-emerald-400 text-emerald-400" />
                <span>محادثة واتساب مباشرة متوفرة</span>
              </div>
              <span className="text-xs bg-emerald-400 text-black px-2 py-0.5 rounded font-bold">متواجد الآن</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#1877F2] hover:bg-[#166fe5] text-white font-bold py-3.5 px-3 rounded-xl text-center flex items-center justify-center gap-2 shadow-sm transition-all transform active:scale-95 text-xs sm:text-sm"
              >
                <Facebook className="w-4 h-4 fill-white" />
                <span>صفحة فيسبوك</span>
              </a>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('السلام عليكم، أريد الاستفسار عن تفاصيل دورة عشاق التجارة الإلكترونية بالتطبيق')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white hover:bg-slate-100 text-slate-950 font-bold py-3.5 px-3 rounded-xl text-center flex items-center justify-center gap-2 shadow-sm transition-all transform active:scale-95 text-xs sm:text-sm"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366] fill-[#25D366]" />
                <span>محادثة واتساب</span>
              </a>
            </div>
          </div>

          {/* Contact Details List */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4 text-right">
            <h3 className="font-bold text-slate-900 text-base font-heading pb-2 border-b border-slate-100">
              معلومات الاتصال والدعم
            </h3>

            <div className="flex items-center gap-3 text-sm text-slate-700">
              <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-800 shrink-0">
                <Facebook className="w-4 h-4 text-blue-600 fill-blue-600" />
              </div>
              <div>
                <div className="text-xs text-slate-500">فيسبوك الرسمي</div>
                <a 
                  href={FACEBOOK_URL} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="font-bold text-blue-600 hover:underline text-xs"
                >
                  عشاق التجارة الإلكترونية على فيسبوك
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3 text-sm text-slate-700">
              <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-800 shrink-0">
                <MessageCircle className="w-4 h-4 text-emerald-600 fill-emerald-600" />
              </div>
              <div>
                <div className="text-xs text-slate-500">واتساب المباشر</div>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('السلام عليكم، أريد التواصل مع فريق الأكاديمية')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-emerald-600 hover:underline text-xs"
                >
                  انقر هنا للمراسلة الفورية عبر واتساب
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3 text-sm text-slate-700">
              <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-800 shrink-0">
                <Mail className="w-4 h-4 text-slate-700" />
              </div>
              <div>
                <div className="text-xs text-slate-500">البريد الإلكتروني</div>
                <div className="font-bold font-mono-num text-slate-900">contact@ecom-elite.ma</div>
              </div>
            </div>

            <div className="flex items-center gap-3 text-sm text-slate-700">
              <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-800 shrink-0">
                <MapPin className="w-4 h-4 text-slate-700" />
              </div>
              <div>
                <div className="text-xs text-slate-500">المقر</div>
                <div className="font-bold text-slate-900">الدار البيضاء - المغرب (وتدريب مباشر أونلاين)</div>
              </div>
            </div>

          </div>

        </div>

        {/* Right Column: Interactive Consultation Form */}
        <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-md text-right">
          
          <div className="space-y-2 mb-6">
            <h2 className="text-2xl font-black text-slate-950 font-heading">
              أرسل استفسارك أو طلب التسجيل
            </h2>
            <p className="text-sm text-slate-600 font-body">
              املأ النموذج أدناه وسيتم التواصل معك مباشرة عبر واتساب لتأكيد طلبك وتزويدك بكافة المعلومات.
            </p>
          </div>

          {isSubmitted ? (
            <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4 animate-in zoom-in-95">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className="text-xl font-bold text-emerald-950 font-heading">
                تم تحويل طلبك بنجاح إلى واتساب!
              </h3>
              <p className="text-sm text-emerald-800">
                فريقنا بانتظارك للإجابة عن أسئلتك وتأكيد حجزك في الدورة فوراً.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="text-xs font-bold text-emerald-900 underline pt-2"
              >
                إرسال استفسار آخر
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  الاسم الكامل <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثال: يوسف العلمي"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#d4af37] focus:ring-2 focus:ring-[#fed65b]/40 outline-none text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  رقم الهاتف أو الواتساب <span className="text-rose-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="مثال: 0612345678"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#d4af37] focus:ring-2 focus:ring-[#fed65b]/40 outline-none text-sm text-slate-900 font-mono-num"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  الموضوع أو المحور المطلوب
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#d4af37] focus:ring-2 focus:ring-[#fed65b]/40 outline-none text-sm text-slate-900 bg-white"
                >
                  <option value="عرض الباقة الكاملة (1000 درهم)">عرض الباقة الكاملة (1000 درهم - جميع المحاور)</option>
                  <option value="محور التجارة الإلكترونية (500 درهم)">محور التجارة الإلكترونية (500 درهم)</option>
                  <option value="محور التصميم والهوية (500 درهم)">محور التصميم والهوية (500 درهم)</option>
                  <option value="محور الإعلانات والتسويق (500 درهم)">محور الإعلانات والتسويق (500 درهم)</option>
                  <option value="محور الذكاء الاصطناعي (500 درهم)">محور الذكاء الاصطناعي (500 درهم)</option>
                  <option value="محور المتجر والموقع (500 درهم)">محور المتجر والموقع (500 درهم)</option>
                  <option value="محور المحتوى والفيديو (500 درهم)">محور المحتوى والفيديو (500 درهم)</option>
                  <option value="محور انفورماتيك والموبايل (500 درهم)">محور انفورماتيك والموبايل (500 درهم)</option>
                  <option value="استفسار عام">استفسار عام / استشارة مجانية</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  رسالتك أو سؤالك (اختياري)
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="هل لديك أي استفسار محدد أو تجربة سابقة تود إخبارنا بها؟"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#d4af37] focus:ring-2 focus:ring-[#fed65b]/40 outline-none text-sm text-slate-900 resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#111827] hover:bg-black text-[#fed65b] py-4 rounded-xl font-bold text-base shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-5 h-5" />
                <span>إرسال الطلب والتواصل الفوري</span>
              </button>

            </form>
          )}

        </div>

      </div>

      {/* Frequently Asked Questions Accordion */}
      <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-md space-y-6 text-right">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-800 shrink-0">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-950 font-heading">
              الأسئلة الشائعة
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">إجابات سريعة على أكثر الأسئلة تكراراً</p>
          </div>
        </div>

        <div className="divide-y divide-slate-100 space-y-3 pt-2">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={idx} className="pt-3">
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between text-right py-3 text-base sm:text-lg font-bold text-slate-900 hover:text-amber-800 transition-colors"
                >
                  <span>{faq.question}</span>
                  {isOpen ? <ChevronUp className="w-5 h-5 text-amber-700 shrink-0" /> : <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />}
                </button>
                {isOpen && (
                  <div className="pb-4 text-sm sm:text-base text-slate-600 font-body leading-relaxed pr-2 animate-in fade-in duration-200">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
