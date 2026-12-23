import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Shield } from "lucide-react";

const AboutHero = () => {
  const { t } = useTranslation();

  return (
    <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background with Parallax effect (simulated via motion) */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop" 
          alt="Luxury Architecture" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-background" />
      </motion.div>
      
      <div className="container relative z-10 mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="inline-flex items-center gap-3 mb-8 bg-white/10 backdrop-blur-md border border-white/20 px-6 py-2 rounded-full shadow-2xl">
            <Shield className="w-5 h-5 text-primary animate-pulse" />
            <span className="text-white font-semibold text-sm tracking-[0.2em] uppercase">
              {t('home.servicesSec.tag')}
            </span>
          </div>
          
          <h1 className="text-white font-extrabold text-5xl md:text-8xl mb-8 tracking-tight leading-tight" style={{ fontFamily: 'var(--font-display)' }}>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/50">
              {t('about.title')}
            </span>
          </h1>
          
          <p className="mt-8 text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto font-light leading-relaxed backdrop-blur-sm p-4 rounded-lg">
             "We don’t just market properties; we connect families with their future homes"
          </p>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-12 flex justify-center"
          >
            <div className="w-px h-24 bg-gradient-to-b from-primary to-transparent" />
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative Breadcrumbs (Simulated) */}
      <div className="absolute bottom-10 left-10 hidden md:block text-white/50 text-sm tracking-widest uppercase z-20">
        Home / About Us
      </div>
    </section>
  );
};

export default AboutHero;
