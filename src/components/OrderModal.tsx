import React, { useState, useEffect } from 'react';
import { COURSE_MODULES, BUNDLE_PRICE, ORIGINAL_BUNDLE_PRICE, WHATSAPP_NUMBER, FACEBOOK_URL } from '../data/academyData';
import { X, Check, Sparkles, MessageCircle, Facebook, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface OrderModalProps {
  isOpen: boolean;
  initialModuleId?: string;
  onClose: () => void;
}

export const OrderModal: React.FC<OrderModalProps> = ({
  isOpen,
  initialModuleId,
  onClose
}) => {
  const [packageType, setPackageType] = useState<'bundle' | 'custom'>('bundle');
  const [selectedModules, setSelectedModules] = useState<string[]>([]);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (initialModuleId && initialModuleId !== 'bundle') {
      setPackageType('custom');
      setSelectedModules([initialModuleId]);
    } else {
      setPackageType('bundle');
      setSelectedModules(COURSE_MODULES.map(m => m.id));
    }
  }, [initialModuleId, isOpen]);

  if (!isOpen) return null;

  const toggleModule = (id: string) => {
    if (selectedModules.includes(id)) {
      if (selectedModules.length > 1) {
        setSelectedModules(selectedModules.filter(mId => mId !== id));
      }
    } else {
      setSelectedModules([...selectedModules, id]);
    }
  };

  // Calculate total price based on individual course prices
  const totalPrice = packageType === 'bundle'
    ? BUNDLE_PRICE
    : selectedModules.reduce((sum, id) => {
        const mod = COURSE_MODULES.find(m => m.id === id);
        return sum + (mod ? mod.price : 0);
      }, 0);

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone) return;

    const selectedList = COURSE_MODULES.filter(m => selectedModules.includes(m.id));
    const moduleNames = packageType === 'bundle'
      ? 'الباقة رقم واحد في المغرب (1000 درهم عوض 12000 درهم)'
      : selectedList.map(m => `${m.title} (${m.price} درهم)`).join(' + ');

    const waMessage = `*طلب تسجيل جديد في أكاديمية عشاق التجارة الإلكترونية بالتطبيق*%0A%0A` +
      `*الاسم الكامل:* ${encodeURIComponent(fullName)}%0A` +
      `*رقم الهاتف:* ${encodeURIComponent(phone)}%0A` +
      `*المدينة:* ${encodeURIComponent(city || 'المغرب')}%0A` +
      `*المجال المختار:* ${encodeURIComponent(moduleNames)}%0A` +
      `*المبلغ الإجمالي:* ${totalPrice} درهم%0A%0A` +
      `_أرجو تزويدي بتفاصيل الدفع وبدء المرافقة والتطبيق العملي._`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${waMessage}`, '_blank');
    setIsSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div 
        className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-6 text-right max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Top Header */}
        <div className="bg-[#0f172a] text-white p-6 relative flex-shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 left-4 p-2 text-slate-300 hover:text-white bg-white/10 rounded-full hover:bg-white/20 transition-colors cursor-pointer"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4" />
            <span>استمارة التسجيل وحجز المقعد في الأكاديمية</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black font-heading text-white">
            انضم الآن بالتطبيق العملي والمرافقة المباشرة
          </h2>
          <p className="text-xs text-slate-300 mt-1">
            اختر المجال المطلوب أو الباقة الشاملة واملأ بياناتك لتأكيد التسجيل.
          </p>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 space-y-6 overflow-y-auto flex-grow">
          
          {isSuccess ? (
            <div className="py-8 text-center space-y-4 animate-in zoom-in-95">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 font-heading">
                تم تجهيز طلبك بنجاح!
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                تم توجيهك إلى واتساب لإتمام تأكيد الحجز وبدء المرافقة والتطبيق العملي فوراً.
              </p>
              <div className="pt-4">
                <button
                  onClick={onClose}
                  className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold text-sm cursor-pointer"
                >
                  إغلاق النافذة
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleOrderSubmit} className="space-y-6">
              
              {/* Package Selection */}
              <div className="space-y-3">
                <label className="block text-xs font-extrabold text-slate-800 uppercase">
                  1. اختر نوع الاشتراك والمجال:
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  
                  {/* Option 1: Full Bundle */}
                  <div
                    onClick={() => {
                      setPackageType('bundle');
                      setSelectedModules(COURSE_MODULES.map(m => m.id));
                    }}
                    className={`p-4 rounded-2xl border-2 cursor-pointer transition-all relative ${
                      packageType === 'bundle'
                        ? 'border-[#d4af37] bg-amber-50/50 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="absolute top-3 left-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                        packageType === 'bundle' ? 'bg-[#d4af37] text-black' : 'border border-slate-300'
                      }`}>
                        {packageType === 'bundle' && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </div>
                    <span className="inline-block bg-[#84cc16] text-black text-[10px] font-black px-2 py-0.5 rounded-full mb-1">
                      الباقة رقم 1 في المغرب
                    </span>
                    <h3 className="font-bold text-sm text-slate-900 font-heading">
                      الباقة رقم واحد في المغرب
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      تشمل جميع المجالات + مرافقة كاملة
                    </p>
                    <div className="mt-2 font-mono-num">
                      <span className="text-lg font-black text-slate-950">{BUNDLE_PRICE} درهم</span>
                      <span className="text-xs text-slate-400 line-through mr-2">عوض {ORIGINAL_BUNDLE_PRICE} DH</span>
                    </div>
                  </div>

                  {/* Option 2: Custom Single Modules */}
                  <div
                    onClick={() => {
                      setPackageType('custom');
                      if (selectedModules.length === COURSE_MODULES.length) {
                        setSelectedModules([COURSE_MODULES[0].id]);
                      }
                    }}
                    className={`p-4 rounded-2xl border-2 cursor-pointer transition-all relative ${
                      packageType === 'custom'
                        ? 'border-slate-900 bg-slate-50 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="absolute top-3 left-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                        packageType === 'custom' ? 'bg-slate-900 text-white' : 'border border-slate-300'
                      }`}>
                        {packageType === 'custom' && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </div>
                    <span className="inline-block bg-slate-200 text-slate-700 text-[10px] font-bold px-2 py-0.5 rounded-full mb-1">
                      اختيار حسب الطلب
                    </span>
                    <h3 className="font-bold text-sm text-slate-900 font-heading">
                      مجال تدريبي مخصص
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      فيديوهات إشهارية 200 DH أو متجر 300 DH
                    </p>
                    <div className="mt-2 font-mono-num">
                      <span className="text-sm font-black text-slate-950">ابتداءً من 200 درهم</span>
                    </div>
                  </div>

                </div>
              </div>

              {/* Module Selection when custom is selected */}
              {packageType === 'custom' && (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 animate-in fade-in">
                  <div className="text-xs font-bold text-slate-700 mb-1">
                    اختر المجال المطلوب:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {COURSE_MODULES.map(module => {
                      const isSelected = selectedModules.includes(module.id);
                      return (
                        <div
                          key={module.id}
                          onClick={() => toggleModule(module.id)}
                          className={`p-3 rounded-xl border text-xs font-bold flex flex-col gap-2 cursor-pointer transition-colors ${
                            isSelected ? 'bg-white border-amber-400 text-slate-950 shadow-xs' : 'bg-slate-100/70 border-slate-200 text-slate-600'
                          }`}
                        >
                          <div className="w-full aspect-square rounded-lg overflow-hidden bg-white p-1 flex items-center justify-center">
                            <img src={module.imageUrl} alt="" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5">
                              <div className={`w-4 h-4 rounded-md flex items-center justify-center text-[10px] ${
                                isSelected ? 'bg-[#d4af37] text-black' : 'border border-slate-300'
                              }`}>
                                {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                              </div>
                              <span className="truncate">{module.title}</span>
                            </div>
                            <span className="font-mono-num text-[11px] font-black text-amber-900">{module.price} DH</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Personal Information */}
              <div className="space-y-3">
                <label className="block text-xs font-extrabold text-slate-800 uppercase">
                  2. معلومات الاتصال الخاصة بك:
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      الاسم الكامل <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="مثال: محمد العمري"
                      className="w-full bg-slate-50 border border-slate-300 focus:border-[#d4af37] focus:bg-white rounded-xl px-3.5 py-2.5 text-sm outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      رقم الواتساب <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="06XXXXXXXX"
                      className="w-full bg-slate-50 border border-slate-300 focus:border-[#d4af37] focus:bg-white rounded-xl px-3.5 py-2.5 text-sm outline-none transition-all font-mono-num text-left"
                      dir="ltr"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    المدينة
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="مثال: الدار البيضاء، مراكش، طنجة، فاس..."
                    className="w-full bg-slate-50 border border-slate-300 focus:border-[#d4af37] focus:bg-white rounded-xl px-3.5 py-2.5 text-sm outline-none transition-all"
                  />
                </div>
              </div>

              {/* Price Summary */}
              <div className="p-4 rounded-2xl bg-slate-900 text-white flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 block font-heading">المبلغ الإجمالي للدفع:</span>
                  <span className="text-2xl font-black text-[#fed65b] font-mono-num">
                    {totalPrice} درهم
                  </span>
                </div>
                <div className="text-left text-xs text-slate-400 font-mono-num">
                  <div>الدفع عند التأكيد</div>
                  <div className="text-emerald-400 font-bold">مرافقة فورية متواصلة</div>
                </div>
              </div>

              {/* Submit Button & Facebook alternative */}
              <button
                type="submit"
                className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-4 rounded-xl font-bold text-base shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>تأكيد التسجيل وإرسال الطلب عبر واتساب</span>
              </button>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#1877F2]/10 hover:bg-[#1877F2]/20 text-[#1877F2] py-2.5 px-4 rounded-xl text-xs font-bold transition-colors"
                >
                  <Facebook className="w-4 h-4 fill-[#1877F2]" />
                  <span>أو تواصل معنا عبر صفحة فيسبوك</span>
                </a>

                <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
                  <ShieldCheck className="w-4 h-4 text-[#84cc16]" />
                  <span>سرية تامة وأمان لبياناتك</span>
                </div>
              </div>

            </form>
          )}

        </div>

      </div>
    </div>
  );
};
