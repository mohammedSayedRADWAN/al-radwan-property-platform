import { motion, type Variants } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Linkedin, Twitter, Instagram, Plus } from "lucide-react";

const AboutTeam = () => {
  const { t } = useTranslation();

  const members = [
    { 
      id: "m1", 
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop",
      socials: { linkedin: "#", twitter: "#", instagram: "#" }
    },
    { 
      id: "m2", 
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop",
      socials: { linkedin: "#", twitter: "#", instagram: "#" }
    },
    { 
      id: "m3", 
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop",
      socials: { linkedin: "#", twitter: "#", instagram: "#" }
    },
    { 
      id: "m4", 
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1974&auto=format&fit=crop",
      socials: { linkedin: "#", twitter: "#", instagram: "#" }
    },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { 
      opacity: 1, 
      scale: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const }
    }
  };

  return (
    <section className="py-24 md:py-32 bg-gray-950 relative overflow-hidden border-t border-white/5">
      {/* 1. Spatial Reset & Cognitive Buffer */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl text-start"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-primary"></span>
              <span className="text-primary font-black uppercase tracking-[0.4em] text-[10px] md:text-xs">
                {t('about.team.tag', 'Our Experts')}
              </span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-[1.1]" style={{ fontFamily: "var(--font-display)" }}>
              {t('about.team.title', 'The Minds Behind Al-Radwan')}
            </h2>
            
            <p className="text-gray-400 text-lg md:text-xl font-light leading-relaxed max-w-xl">
              {t('about.team.desc', 'A dedicated team of professionals committed to delivering excellence and innovation in the Egyptian real estate market.')}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="hidden md:block"
          >
             <div className="px-6 py-3 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-white/50 text-sm font-medium">
               {members.length} Professional Members
             </div>
          </motion.div>
        </div>

        {/* 2. Responsive Grid Optimization (2 columns on mobile to prevent infinite scroll) */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8"
        >
          {members.map((member) => (
            <motion.div 
              key={member.id} 
              variants={itemVariants}
              className="group relative"
            >
              {/* Card Container */}
              <div className="relative aspect-[3/4] md:aspect-[4/5] overflow-hidden rounded-[1.5rem] md:rounded-[2.5rem] bg-gray-900 border border-white/5 group-hover:border-primary/50 transition-all duration-500 shadow-2xl">
                
                {/* 4. Balanced Saturation (Static state is premium, not dead) */}
                <img 
                  src={member.image} 
                  alt={t(`about.team.members.${member.id}.name`)} 
                  className="w-full h-full object-cover grayscale-[0.4] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 brightness-[0.8] group-hover:brightness-100"
                  loading="lazy"
                />
                
                {/* Legibility Layer (Dark gradient for icon contrast) */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-500" />
                
                {/* 3. Mobile-First Accessibility (Icons visible on touch, reveal on desktop) */}
                <div className="absolute bottom-4 left-4 right-4 md:bottom-8 md:left-8 md:right-8 flex flex-col items-center gap-4 z-20">
                  
                  {/* Glassmorphism Socials */}
                  <div className="w-full bg-slate-950/60 backdrop-blur-xl border border-white/10 p-2 md:p-3 rounded-xl md:rounded-2xl flex justify-center gap-4 md:gap-6 shadow-2xl md:translate-y-4 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 transition-all duration-500">
                    <a href={member.socials.linkedin} className="text-white hover:text-primary transition-colors p-1" aria-label="LinkedIn">
                      <Linkedin size={18} className="md:w-5 md:h-5" />
                    </a>
                    <a href={member.socials.twitter} className="text-white hover:text-primary transition-colors p-1" aria-label="Twitter">
                      <Twitter size={18} className="md:w-5 md:h-5" />
                    </a>
                    <a href={member.socials.instagram} className="text-white hover:text-primary transition-colors p-1" aria-label="Instagram">
                      <Instagram size={18} className="md:w-5 md:h-5" />
                    </a>
                  </div>

                  {/* Plus indicator for mobile discoverability */}
                  <div className="md:hidden w-8 h-8 rounded-full bg-primary/20 backdrop-blur-md border border-primary/40 flex items-center justify-center text-primary animate-pulse">
                    <Plus size={16} />
                  </div>
                </div>
              </div>

              {/* Info Area - Consistent Vertical Rhythm */}
              <div className="mt-6 text-start px-2">
                <h3 className="text-lg md:text-2xl font-bold text-white mb-1 group-hover:text-primary transition-colors duration-300 truncate">
                  {t(`about.team.members.${member.id}.name`)}
                </h3>
                <p className="text-primary/70 font-bold text-[10px] md:text-xs uppercase tracking-widest">
                  {t(`about.team.members.${member.id}.role`)}
                </p>
                <div className="mt-4 w-6 h-px bg-white/10 group-hover:w-12 group-hover:bg-primary transition-all duration-500"></div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutTeam;
