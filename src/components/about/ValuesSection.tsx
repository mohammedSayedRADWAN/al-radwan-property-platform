import { motion } from "framer-motion";
import { Building2, Target, Shield, Award, Users, Gem } from "lucide-react";
import { useTranslation } from "react-i18next";

const ValuesSection = () => {
  const { t } = useTranslation();

  const values = [
    { 
        icon: Shield, 
        title: "Integrity", 
        desc: "We build trust through transparency and ethical practices in every transaction.",
        color: "bg-blue-50 text-blue-600"
    },
    { 
        icon: Target, 
        title: "Precision", 
        desc: "Our market analysis and property matching are driven by data and local expertise.",
        color: "bg-red-50 text-red-600"
    },
    { 
        icon: Gem, 
        title: "Excellence", 
        desc: "Providing a premium experience that goes beyond simply buying or selling.",
        color: "bg-amber-50 text-amber-600"
    },
    { 
        icon: Users, 
        title: "Family-Centric", 
        desc: "We understand that a home is where your family's future begins.",
        color: "bg-emerald-50 text-emerald-600"
    },
    { 
        icon: Building2, 
        title: "Innovation", 
        desc: "Using the latest digital tools to showcase properties in their best light.",
        color: "bg-purple-50 text-purple-600"
    },
    { 
        icon: Award, 
        title: "Heritage", 
        desc: "Years of experience in the Egyptian market, rooted in tradition and quality.",
        color: "bg-slate-50 text-slate-600"
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h6 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary font-bold uppercase tracking-[0.3em] mb-4 text-sm"
          >
            {t('home.servicesSec.tag')}
          </motion.h6>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-foreground leading-tight" 
            style={{ fontFamily: "var(--font-display)" }}
          >
            Our Core Values & Philosophy
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-lg text-muted-foreground mt-6"
          >
            Guided by principles that put people first, we've shaped the real estate landscape with dedication and passion.
          </motion.p>
        </div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {values.map((value, idx) => (
            <motion.div 
              key={idx} 
              variants={itemVariants}
              className="group p-10 rounded-[2.5rem] bg-gray-50 border border-transparent hover:border-primary/20 hover:bg-white hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500"
            >
              <div className={`w-16 h-16 rounded-2xl ${value.color} flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                <value.icon size={32} />
              </div>
              <h5 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: "var(--font-display)" }}>{value.title}</h5>
              <p className="text-muted-foreground leading-relaxed group-hover:text-foreground/70 transition-colors">
                {value.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ValuesSection;
