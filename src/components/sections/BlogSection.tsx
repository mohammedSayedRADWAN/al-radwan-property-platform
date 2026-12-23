import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Calendar, User, ArrowRight, BookOpen } from "lucide-react";

interface BlogPost {
  id: number;
  title_en: string;
  title_ar: string;
  category_en: string;
  category_ar: string;
  date: string;
  author: string;
  image: string;
}

const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title_en: "Real Estate Market Trends in New Cairo 2024",
    title_ar: "اتجاهات سوق العقارات في القاهرة الجديدة 2024",
    category_en: "Market Analysis",
    category_ar: "تحليل السوق",
    date: "2024-04-15",
    author: "Admin",
    image: "/img/content-of-radwan/4_resize.jpg"
  },
  {
    id: 2,
    title_en: "How to Choose the Perfect Luxury Villa",
    title_ar: "كيفية اختيار الفيلا الفاخرة المثالية",
    category_en: "Buying Guide",
    category_ar: "دليل الشراء",
    date: "2024-04-10",
    author: "Admin",
    image: "/img/content-of-radwan/13_resize.jpg"
  },
  {
    id: 3,
    title_en: "Investment Opportunities in North Coast",
    title_ar: "فرص الاستثمار في الساحل الشمالي",
    category_en: "Investment",
    category_ar: "الاستثمار",
    date: "2024-04-05",
    author: "Admin",
    image: "/img/content-of-radwan/14_resize.jpg"
  }
];

const BlogSection = () => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  return (
    <section className="py-24 bg-slate-50/50" aria-labelledby="blog-heading">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl text-start rtl:text-right">
            <div className="inline-flex items-center gap-2 text-primary mb-4 bg-primary/5 px-4 py-1.5 rounded-full border border-primary/10">
              <BookOpen className="w-4 h-4" />
              <span className="font-bold tracking-widest uppercase text-xs">{t('home.blog.tag')}</span>
            </div>
            <h2 id="blog-heading" className="text-4xl md:text-5xl font-black text-slate-900 font-display">
              {t('home.blog.title')}
            </h2>
          </div>
          
          <Link 
            to="/listings" 
            className="hidden md:flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all group"
          >
            {t('home.viewMore')}
            <ArrowRight className={`w-5 h-5 ${isAr ? 'rotate-180' : ''}`} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <article 
              key={post.id} 
              className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full"
            >
              {/* Image Container with Floating Category */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={isAr ? post.title_ar : post.title_en} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  loading="lazy"
                />
                <div className="absolute top-4 start-4">
                  <span className="bg-white/90 backdrop-blur-md text-primary text-xs font-bold px-4 py-2 rounded-full shadow-lg uppercase tracking-wider">
                    {isAr ? post.category_ar : post.category_en}
                  </span>
                </div>
              </div>

              {/* Content Area */}
              <div className="p-8 flex flex-col flex-1">
                {/* Meta info at the top */}
                <div className="flex items-center gap-4 text-xs text-slate-400 mb-6 font-medium">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-primary/60" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-primary/60" />
                    {post.author}
                  </span>
                </div>

                <h3 className="text-2xl font-bold mb-6 text-slate-900 line-clamp-2 hover:text-primary transition-colors leading-snug">
                  <Link to="/listings">
                    {isAr ? post.title_ar : post.title_en}
                  </Link>
                </h3>

                {/* Footer with improved CTA */}
                <div className="mt-auto pt-6 border-t border-slate-50">
                  <Link 
                    to="/listings" 
                    className="inline-flex items-center gap-2 text-slate-900 font-bold text-sm group-hover:text-primary transition-colors"
                  >
                    {t('home.blog.readMore', 'Read the full article')}
                    <ArrowRight className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${isAr ? 'rotate-180 group-hover:-translate-x-1' : ''}`} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile View More CTA */}
        <div className="mt-12 text-center md:hidden">
          <Link 
            to="/listings" 
            className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-xl font-bold"
          >
            {t('home.viewMore')}
            <ArrowRight className={`w-5 h-5 ${isAr ? 'rotate-180' : ''}`} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default React.memo(BlogSection);
