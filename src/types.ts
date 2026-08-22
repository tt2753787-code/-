export type ScreenType = 'home' | 'about' | 'privacy' | 'contact' | 'terms';

export interface CourseModule {
  id: string;
  title: string;
  category: string;
  price: number;
  originalPrice: number;
  description: string;
  imageUrl: string;
  badge?: string;
  whatsappMessage?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  city: string;
  quote: string;
  result: string;
  avatar: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

