import { motion } from "framer-motion";

const JourneyTimeline = () => {
  const milestones = [
    { year: "2010", title: "The Beginning", desc: "Al-Radwan was founded with a single office and a big vision for the Egyptian real estate market." },
    { year: "2015", title: "Expanding Horizons", desc: "Reached a milestone of 100+ successful property closings and expanded to new administrative regions." },
    { year: "2018", title: "Digital Transformation", desc: "Launched our first digital property hub, revolutionizing how clients browse luxury listings." },
    { year: "2021", title: "Award Winning", desc: "Recognized as 'Best Boutique Agency' for our personalized approach to family home connection." },
    { year: "2024", title: "The Future", desc: "Continuing to lead with innovation, integrity, and a focus on building lasting communities." },
  ];

  return (
    <section className="py-24 md:py-32 bg-slate-900 text-white overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: "var(--font-display)" }}>Our Journey</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-white/10 hidden md:block" />

          <div className="space-y-16 md:space-y-32">
            {milestones.map((milestone, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className={`flex flex-col md:flex-row items-center ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Content */}
                <div className="w-full md:w-1/2 px-8">
                    <div className={`p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors ${idx % 2 === 0 ? 'text-right' : 'text-left'}`}>
                        <span className="text-primary font-bold text-4xl mb-4 block" style={{ fontFamily: "var(--font-display)" }}>{milestone.year}</span>
                        <h4 className="text-2xl font-bold mb-4">{milestone.title}</h4>
                        <p className="text-gray-400 leading-relaxed">{milestone.desc}</p>
                    </div>
                </div>

                {/* Dot */}
                <div className="relative z-10 w-12 h-12 flex items-center justify-center my-8 md:my-0">
                    <div className="w-4 h-4 bg-primary rounded-full shadow-[0_0_20px_rgba(255,165,0,0.8)]" />
                    <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping" />
                </div>

                {/* Spacer for Desktop */}
                <div className="w-full md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default JourneyTimeline;
