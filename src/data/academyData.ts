import { CourseModule, FAQItem } from '../types';
import videoAdImg from '../assets/images/video_ad_badge_1787339058856.jpg';
import storeBadgeImg from '../assets/images/store_badge_card_1787339072630.jpg';
import adsBadgeImg from '../assets/images/ads_badge_card_1787339088230.jpg';
import simpleLogoImg from '../assets/images/simple_clean_logo_1787341076298.jpg';

export const HANDS_BG_IMAGE = simpleLogoImg;
export const SIMPLE_LOGO_IMAGE = simpleLogoImg;
export const WHATSAPP_NUMBER = '212632336160';
export const DISPLAY_PHONE = '0632336160';
export const FACEBOOK_URL = 'https://web.facebook.com/profile.php?id=100077567356941';

// Prices updated exactly as requested:
export const BUNDLE_PRICE = 1000;
export const ORIGINAL_BUNDLE_PRICE = 12000;

export const COURSE_MODULES: CourseModule[] = [
  {
    id: 'video_ad',
    title: 'فيديوهات إشهارية (2)',
    category: 'صناعة الإعلانات والمونتاج',
    price: 200,
    originalPrice: 300,
    description: 'مونتاج، سيناريو، تعليق، مؤثرات - فيديوهات إشهارية 2 غتخدمهم بيديك بلا متبقا تشري فيديو إشهاري.',
    imageUrl: videoAdImg,
    badge: 'فيديوهات إشهارية 2',
    whatsappMessage: 'السلام عليكم، أريد الاستفسار والتسجيل في دورة فيديوهات إشهارية (2) بسعر 200 درهم (عوض 300 درهم)'
  },
  {
    id: 'ecommerce_store',
    title: 'المتجر الكامل محترف',
    category: 'المتاجر الإلكترونية',
    price: 300,
    originalPrice: 400,
    description: 'المتجر الكامل محترف - باراكا من الخدمة فالصفحات أو الكاطالوg تصاوبو بيديك بجودة عالية YouCan و WordPress.',
    imageUrl: storeBadgeImg,
    badge: 'المتجر الكامل محترف',
    whatsappMessage: 'السلام عليكم، أريد الاستفسار والتسجيل في دورة المتجر الكامل محترف بسعر 300 درهم (عوض 400 درهم)'
  },
  {
    id: 'ads_marketing',
    title: 'الباقة رقم واحد في المغرب',
    category: 'الإعلانات والمبيعات',
    price: 1000,
    originalPrice: 12000,
    description: 'الباقة رقم واحد في المغرب - باركا من الخدمة فالجروبات أو فماركيت بلايس، طلق الادس ودخل 6000 كليان لواتساب ديالك.',
    imageUrl: adsBadgeImg,
    badge: 'الباقة رقم 1 في المغرب',
    whatsappMessage: 'السلام عليكم، أريد الاستفسار والتسجيل في الباقة رقم واحد في المغرب بسعر 1000 درهم (عوض 12000 درهم)'
  }
];

export const FAQS: FAQItem[] = [
  {
    category: 'التسجيل والدراسة',
    question: 'هل الدورة مناسبة للمبتدئين الذين ليس لديهم أي تجربة سابقة؟',
    answer: 'نعم بالتأكيد! صُمم البرنامج التعليمي ليبدأ معك خطوة بخطوة من الصفر ومن الأساسيات حتى تصبح قادراً على تشغيل وتوسيع متجرك بنفسك تطبيقياً وبيديك.'
  },
  {
    category: 'التسجيل والدراسة',
    question: 'ماذا تعني عبارة "باش عرفت انك غاتعلم من عندي حيت غادي نخليك تخدم بيديك"؟',
    answer: 'فلسفتنا في الأكاديمية لا تعتمد على النظريات العقيمة أو الحشو، بل كل محور تطبقه عملياً على جهازك وتنجز مشاريع حقيقية وتطلق حملات فعلية تحت إشرافنا ومرافقتنا المباشرة.'
  },
  {
    category: 'العروض والأسعار',
    question: 'ما هي الأسعار المحددة لكل مجال؟',
    answer: 'فيديوهات إشهارية (2) بـ 200 درهم (عوض 300 درهم)، المتجر الكامل محترف بـ 300 درهم (عوض 400 درهم)، ودورة الباقة رقم واحد في المغرب بـ 1000 درهم (عوض 12000 درهم).'
  },
  {
    category: 'الدعم والمرافقة',
    question: 'كيف أتواصل معكم إذا واجهتني مشكلة أثناء التطبيق؟',
    answer: 'نوفر دعماً ومرافقة مستمرة عبر زر الواتساب المباشر وصفحتنا الرسمية على فيسبوك للإجابة على جميع الاستفسارات ومساعدتك على حل أي عائق تقني أو تسويقي.'
  },
  {
    category: 'الدفع والاستلام',
    question: 'كيف يتم الدفع والوصول للمحتوى؟',
    answer: 'يتم الدفع عبر التحويل البنكي أو وكالات تحويل الأموال أو وسائل الدفع المعتمدة في المغرب، ويتم تفعيل وصولك الفوري للمنصة والمرافقة خلال دقائق بعد التواصل معنا عبر واتساب.'
  }
];
