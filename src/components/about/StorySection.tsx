import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const StorySection = () => {
  const { t } = useTranslation();

  return (
    <section className="py-24 md:py-32 overflow-hidden bg-background">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <div className="inline-flex items-center gap-3 text-primary mb-6">
              <span className="w-12 h-[2px] bg-primary rounded-full" />
              <span className="font-bold tracking-[0.2em] text-xs md:text-sm uppercase">{t('home.jazura.tag')}</span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-bold mb-10 text-foreground leading-[1.1]" style={{ fontFamily: "var(--font-display)" }}>
              {t('home.jazura.title')}
            </h2>
            
            <div className="space-y-8 text-lg md:text-xl text-muted-foreground leading-relaxed border-l-4 border-primary/20 pl-8 rtl:border-l-0 rtl:border-r-4 rtl:pl-0 rtl:pr-8">
              <p className="font-medium text-foreground/80">{t('about.body1')}</p>
              <p className="font-light">{t('about.body2')}</p>
            </div>

            <div className="mt-12 flex items-center gap-6">
                <div className="flex -space-x-4 rtl:space-x-reverse">
                    {[1, 2, 3, 4].map((i) => (
                        <img 
                            key={i}
                            src={`https://i.pravatar.cc/150?u=${i + 10}`} 
                            alt="Team Member" 
                            className="w-12 h-12 rounded-full border-4 border-background object-cover"
                        />
                    ))}
                    <div className="w-12 h-12 rounded-full border-4 border-background bg-primary flex items-center justify-center text-white text-xs font-bold">
                        +12
                    </div>
                </div>
                <p className="text-sm font-medium text-muted-foreground">
                    Trusted by over <span className="text-foreground font-bold">500+ families</span> across Egypt.
                </p>
            </div>
          </motion.div>
          
          {/* Visual Content - Split Image Grid */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative aspect-[4/5] md:aspect-square rounded-[3rem] overflow-hidden shadow-2xl group">
               <img 
                 alt="Premium Property" 
                 src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop" 
                 className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
               
               <div className="absolute bottom-8 left-8 right-8 p-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl">
                    <p className="text-white/90 text-lg font-medium italic">
                        "Excellence is not a skill, it's an attitude."
                    </p>
                    <p className="text-primary font-bold mt-2 text-sm uppercase tracking-widest">— Al-Radwan Philosophy</p>
               </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl -z-10" />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default StorySection;
