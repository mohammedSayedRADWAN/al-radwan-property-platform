import { motion } from "framer-motion";
import { Play, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";

const FounderInsights = () => {
  const { t } = useTranslation();

  const insights = [
    {
      id: 1,
      thumbnail: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1073&auto=format&fit=crop",
      tag: t('about.insights.investmentTip', 'Investment Tip'),
      title: t('about.insights.marketOutlook', 'Market Outlook 2024'),
      duration: "1:45",
    },
    {
      id: 2,
      thumbnail: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1170&auto=format&fit=crop",
      tag: t('about.insights.marketUpdate', 'Market Update'),
      title: t('about.insights.whyNewCairo', 'Why New Cairo?'),
      duration: "2:10",
    },
    {
      id: 3,
      thumbnail: "https://images.unsplash.com/photo-1516156008625-3a9d6067fab5?q=80&w=1170&auto=format&fit=crop",
      tag: t('about.insights.buyingGuide', 'Buying Guide'),
      title: t('about.insights.howToChoose', 'How to Choose Your Unit'),
      duration: "3:05",
    },
    {
      id: 4,
      thumbnail: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1170&auto=format&fit=crop",
      tag: t('about.insights.successStory', 'Success Story'),
      title: t('about.insights.ourClientJourney', 'Our Client Journey'),
      duration: "1:55",
    },
  ];

  return (
    <section className="py-24 bg-gray-950 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 blur-[150px] rounded-full translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-3 mb-4">
               <Sparkles className="text-primary w-5 h-5" />
               <span className="text-primary font-bold tracking-[0.3em] uppercase text-sm">
                 {t('about.insights.tag', 'Direct Insights')}
               </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6" style={{ fontFamily: "var(--font-display)" }}>
              {t('about.insights.title', 'Founder\'s Real Estate Hub')}
            </h2>
            <p className="text-gray-400 text-lg md:text-xl font-light">
              {t('about.insights.desc', 'Exclusive tips and market insights directly from the experts who shaped Al-Radwan.')}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
             <button className="px-8 py-4 bg-white/5 backdrop-blur-md border border-white/10 text-white rounded-full hover:bg-primary transition-all font-bold">
               {t('about.insights.viewAll', 'View All Tips')}
             </button>
          </motion.div>
        </div>

        {/* Reels/TikTok Style Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 overflow-x-auto pb-8 md:pb-0 no-scrollbar">
          {insights.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="min-w-[280px] md:min-w-0 group"
            >
              <div className="relative aspect-[9/16] rounded-[2rem] overflow-hidden border border-white/10 bg-gray-900 shadow-2xl">
                <img 
                  src={item.thumbnail} 
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                />
                
                {/* Floating Tags */}
                <div className="absolute top-6 left-6 flex flex-col gap-2">
                   <span className="px-4 py-1.5 bg-primary/80 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg">
                      {item.tag}
                   </span>
                </div>

                {/* Duration */}
                <div className="absolute top-6 right-6">
                   <span className="text-white/60 text-xs font-mono bg-black/40 px-2 py-1 rounded backdrop-blur-sm">
                      {item.duration}
                   </span>
                </div>

                {/* Pulse Play Icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 bg-primary/40 blur-xl rounded-full"
                    />
                    <div className="relative w-16 h-16 bg-white rounded-full flex items-center justify-center text-black shadow-2xl group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <Play fill="currentColor" className="ml-1" size={24} />
                    </div>
                  </div>
                </div>

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black via-black/40 to-transparent">
                   <h3 className="text-white text-xl md:text-2xl font-bold leading-tight group-hover:text-primary transition-colors">
                     {item.title}
                   </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FounderInsights;
