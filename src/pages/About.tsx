import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Award } from "lucide-react";
import AboutHero from "@/components/about/AboutHero";
import StorySection from "@/components/about/StorySection";
import CompanyGallery from "@/components/about/CompanyGallery";
import FounderInsights from "@/components/about/FounderInsights";
import StatsSection from "@/components/about/StatsSection";
import ValuesSection from "@/components/about/ValuesSection";
import JourneyTimeline from "@/components/about/JourneyTimeline";
import AboutTeam from "@/components/about/AboutTeam";

const About = () => {
  const { t } = useTranslation();

  return (
    <div className="w-full bg-background overflow-hidden relative">
      
      {/* 1. Hero Section - Cinematic Entrance */}
      <AboutHero />

      {/* 2. Stats Section - Animated Counters */}
      <StatsSection />

      {/* 3. Story Content - Split Layout */}
      <StorySection />

      {/* 4. Company Gallery - Bento Grid */}
      <CompanyGallery />

      {/* 5. Founder Insights - Video Hub */}
      <FounderInsights />

      {/* Spatial & Cognitive Reset - Transitional Divider */}
      <div className="relative py-12 md:py-20 bg-gray-950">
        <div className="container mx-auto px-4">
          <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
      </div>

      {/* 6. Our Team - Luxury Cards */}
      <AboutTeam />

      {/* 7. Core Values - Modern Grid */}
      <ValuesSection />

      {/* 8. Our Journey - Interactive Timeline */}
      <JourneyTimeline />
      
      {/* 9. Luxury CTA - Refined Finish */}
      <section className="relative py-32 overflow-hidden bg-gray-950">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1600&q=80" 
            alt="Luxury Villa" 
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20" />
        </div>

        <div className="container mx-auto px-4 max-w-4xl relative z-10 text-center">
           <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6 }}
           >
             <div className="inline-flex items-center justify-center gap-3 mb-10">
               <div className="w-16 h-[1px] bg-primary/50"></div>
               <Award className="text-primary w-8 h-8" />
               <div className="w-16 h-[1px] bg-primary/50"></div>
             </div>
             
             <h2 className="text-4xl md:text-7xl font-bold mb-10 text-white leading-tight" style={{ fontFamily: "var(--font-display)" }}>
               Ready to find your <br/> <span className="text-primary italic">future home?</span>
             </h2>
             
             <p className="text-xl text-gray-400 mb-14 max-w-2xl mx-auto font-light">
               Let our experts guide you through the process of connecting with the perfect property for your family.
             </p>
             
             <motion.a 
               href="/contact" 
               whileHover={{ scale: 1.05 }}
               whileTap={{ scale: 0.95 }}
               className="inline-flex items-center justify-center gap-4 bg-white text-black px-12 py-6 rounded-full font-bold text-xl hover:bg-primary hover:text-white transition-all shadow-[0_0_40px_rgba(255,255,255,0.05)] hover:shadow-primary/40 group"
             >
               {t('home.cta.btn')}
               <span className="transition-transform group-hover:translate-x-2">→</span>
             </motion.a>
           </motion.div>
        </div>
      </section>

    </div>
  );
};

export default About;
