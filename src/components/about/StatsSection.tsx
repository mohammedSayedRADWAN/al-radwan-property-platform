import { motion, useInView, useSpring, useTransform } from "framer-motion";
import { useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";

const Counter = ({ value, suffix = "+" }: { value: number; suffix?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  const springValue = useSpring(0, {
    stiffness: 100,
    damping: 30,
    duration: 2000,
  });

  const displayValue = useTransform(springValue, (current) => Math.floor(current));

  useEffect(() => {
    if (isInView) {
      springValue.set(value);
    }
  }, [isInView, value, springValue]);

  return (
    <span ref={ref}>
      <motion.span>{displayValue}</motion.span>
      {suffix}
    </span>
  );
};

const StatsSection = () => {
  const { t } = useTranslation();

  const stats = [
    { value: 15, label: t('home.stats.years'), delay: 0.1 },
    { value: 99, label: t('home.stats.clients'), delay: 0.2 },
    { value: 450, label: "Properties Sold", delay: 0.3 },
    { value: 12, label: "Partner Cities", delay: 0.4 },
  ];

  return (
    <section className="py-20 bg-primary/5 relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: stat.delay }}
              className="text-center group"
            >
              <div className="text-4xl md:text-6xl font-extrabold text-primary mb-3 transition-transform duration-300 group-hover:scale-110" style={{ fontFamily: "var(--font-display)" }}>
                <Counter value={stat.value} />
              </div>
              <div className="text-xs md:text-sm font-bold text-foreground/60 uppercase tracking-[0.2em]">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Decorative background grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '30px 30px' }} 
      />
    </section>
  );
};

export default StatsSection;
