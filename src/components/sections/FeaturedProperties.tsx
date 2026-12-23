import React, { useMemo, useCallback } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ChevronLeft, ChevronRight, Loader2, Sparkles } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import PropertyCard from "@/components/PropertyCard";
import { Tables } from "@/integrations/supabase/types";

interface FeaturedPropertiesProps {
  properties: Tables<"properties">[] | undefined;
  isLoading: boolean;
}

const FeaturedProperties = ({ properties, isLoading }: FeaturedPropertiesProps) => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  // 1. PERFORMANCE: Memoize filtered data to prevent re-calculation on every render
  const featuredList = useMemo(() => {
    return properties?.filter(p => !(p as any).is_deleted).slice(0, 8) || [];
  }, [properties]);

  // 2. CAROUSEL SETUP
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: true, 
    align: "start",
    direction: isRtl ? "rtl" : "ltr"
  });

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4">
        <Loader2 className="w-10 h-10 animate-spin text-primary/60" />
        <p className="text-muted-foreground animate-pulse font-medium">{t('common.loading')}</p>
      </div>
    );
  }

  if (!featuredList || featuredList.length === 0) {
    return null;
  }

  return (
    <section className="py-24 relative bg-slate-50/50 overflow-hidden" aria-labelledby="featured-title">
      {/* Visual Flair: Abstract background circle */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        
        {/* Header Section with Improved Visual Hierarchy */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl text-start rtl:text-right">
            <div className="inline-flex items-center gap-2 text-primary mb-3 bg-primary/10 px-4 py-1.5 rounded-full border border-primary/20">
              <Sparkles className="w-4 h-4" />
              <span className="font-bold tracking-widest uppercase text-xs">{t('home.featuredTitle')}</span>
            </div>
            <h2 id="featured-title" className="text-4xl md:text-5xl font-black text-foreground leading-[1.1] font-display">
              {t('home.featuredSub')}
            </h2>
          </div>

          {/* Carousel Navigation Controls (Desktop Focus) */}
          <div className="hidden md:flex gap-3 mb-2">
            <button 
              onClick={scrollPrev}
              className="w-12 h-12 rounded-full border border-border bg-white flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-sm group active:scale-95"
              aria-label="Previous slide"
            >
              <ChevronLeft className={`w-6 h-6 ${isRtl ? 'rotate-180' : ''} transition-transform`} />
            </button>
            <button 
              onClick={scrollNext}
              className="w-12 h-12 rounded-full border border-border bg-white flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-sm group active:scale-95"
              aria-label="Next slide"
            >
              <ChevronRight className={`w-6 h-6 ${isRtl ? 'rotate-180' : ''} transition-transform`} />
            </button>
          </div>
        </div>

        {/* Carousel Content */}
        <div className="overflow-hidden px-2 -mx-2 cursor-grab active:cursor-grabbing" ref={emblaRef}>
          <div className="flex -ml-4 md:-ml-6">
            {featuredList.map((property) => (
              <div 
                key={property.id} 
                className="flex-[0_0_100%] sm:flex-[0_0_50%] md:flex-[0_0_33.333%] lg:flex-[0_0_25%] min-w-0 pl-4 md:pl-6 py-4"
              >
                <PropertyCard property={property} />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Action Area */}
        <div className="text-center mt-16">
          <Link 
            to="/listings" 
            className="inline-flex items-center gap-3 bg-foreground text-background px-10 py-4 rounded-xl font-bold hover:bg-primary hover:text-white transition-all shadow-lg hover:shadow-primary/20 group"
          >
            {t('home.viewMore')}
            <ChevronRight className={`w-5 h-5 ${isRtl ? 'rotate-180' : ''} group-hover:translate-x-1 transition-transform`} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default React.memo(FeaturedProperties);
