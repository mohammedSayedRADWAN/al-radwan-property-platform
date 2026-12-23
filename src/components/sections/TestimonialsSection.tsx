import React from "react";
import { useTranslation } from "react-i18next";
import { Quote, Star } from "lucide-react";

interface Testimonial {
  id: number;
  name_en: string;
  name_ar: string;
  role_en: string;
  role_ar: string;
  text_en: string;
  text_ar: string;
  image: string;
  rating: number;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name_en: "Ahmed Abdallah",
    name_ar: "أحمد عبدالله",
    role_en: "Premium Client",
    role_ar: "عميل مميز",
    text_en: "The service was exceptional. They helped me find my dream home with professional guidance at every step.",
    text_ar: "الخدمة كانت استثنائية. ساعدوني في العثور على منزل أحلامي مع توجيه احترافي في كل خطوة.",
    image: "/img/content-of-radwan/team_resize.jpg",
    rating: 5
  },
  {
    id: 2,
    name_en: "Sarah Mansour",
    name_ar: "سارة منصور",
    role_en: "Investor",
    role_ar: "مستثمرة",
    text_en: "Working with Al-Radwan was a game changer for my investment portfolio. Their market insights are unmatched.",
    text_ar: "التعامل مع الرضوان كان نقطة تحول لمحفظتي الاستثمارية. رؤيتهم للسوق لا مثيل لها.",
    image: "/img/content-of-radwan/team_resize.jpg",
    rating: 5
  },
  {
    id: 3,
    name_en: "Mohamed Zaki",
    name_ar: "محمد زكي",
    role_en: "Home Owner",
    role_ar: "صاحب منزل",
    text_en: "Transparency and trust are what define this team. I highly recommend them for anyone looking for luxury properties.",
    text_ar: "الشفافية والثقة هما ما يميز هذا الفريق. أوصي بهم بشدة لأي شخص يبحث عن عقارات فاخرة.",
    image: "/img/content-of-radwan/team_resize.jpg",
    rating: 5
  }
];

const TestimonialsSection = () => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  return (
    <section className="py-24 relative bg-slate-950 overflow-hidden text-white" aria-labelledby="testimonials-heading">
      {/* Background Image with optimized overlay */}
      <div className="absolute inset-0 opacity-20 bg-[url('/img/bg/20.jpg')] bg-cover bg-center grayscale pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-transparent to-slate-950/80 pointer-events-none" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-primary mb-4 bg-primary/10 px-4 py-1 rounded-full border border-primary/20">
             <Quote className="w-4 h-4" />
             <span className="font-bold tracking-widest uppercase text-xs">{t('home.testimonials.tag')}</span>
          </div>
          <h2 id="testimonials-heading" className="text-4xl md:text-5xl font-black font-display leading-tight">
            {t('home.testimonials.title')}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item) => (
            <div 
              key={item.id} 
              className="group bg-white/[0.03] backdrop-blur-xl p-8 rounded-[2rem] border border-white/10 hover:border-primary/50 hover:bg-white/[0.06] transition-all duration-500 flex flex-col h-full"
            >
              {/* Star Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>

              <blockquote className="flex-1">
                <p className="text-slate-300 italic text-lg leading-relaxed mb-8">
                  "{isAr ? item.text_ar : item.text_en}"
                </p>
              </blockquote>

              <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                <img 
                  src={item.image} 
                  alt={isAr ? item.name_ar : item.name_en} 
                  className="w-14 h-14 rounded-full border-2 border-primary/50 object-cover group-hover:border-primary transition-colors duration-500" 
                  loading="lazy"
                />
                <div>
                  <h4 className="font-bold text-lg text-white">
                    {isAr ? item.name_ar : item.name_en}
                  </h4>
                  <span className="text-primary text-sm font-semibold opacity-80">
                    {isAr ? item.role_ar : item.role_en}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default React.memo(TestimonialsSection);
