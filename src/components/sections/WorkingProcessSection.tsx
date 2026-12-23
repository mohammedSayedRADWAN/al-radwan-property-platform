import React from "react";
import { useTranslation } from "react-i18next";
import { Search, FileText, KeyRound, Settings } from "lucide-react";

const WorkingProcessSection = () => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  const PROCESS_STEPS = [
    {
      id: 1,
      icon: <Search className="w-8 h-8" />,
    },
    {
      id: 2,
      icon: <FileText className="w-8 h-8" />,
    },
    {
      id: 3,
      icon: <KeyRound className="w-8 h-8" />,
    }
  ];

  return (
    <section className="py-24 relative bg-slate-900 border-b border-border overflow-hidden" aria-labelledby="process-heading">
      {/* Background with parallax effect */}
      <div className="absolute inset-0 opacity-10 bg-[url('/img/bg/10.jpg')] bg-cover bg-fixed bg-center" aria-hidden="true" />
      
      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 to-slate-900/90 pointer-events-none" aria-hidden="true" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="bg-white rounded-[2.5rem] p-8 sm:p-12 lg:p-16 shadow-2xl relative overflow-hidden border border-slate-100">
          
          {/* Abstract corner decoration inside card */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/5 rounded-full blur-2xl pointer-events-none" aria-hidden="true" />

          <div className="text-center mb-16 relative z-10">
            <div className="inline-flex items-center gap-2 text-primary mb-4 bg-primary/5 px-4 py-1.5 rounded-full border border-primary/10">
              <Settings className="w-4 h-4 animate-spin-slow" style={{ animationDuration: '4s' }} />
              <span className="font-bold tracking-widest uppercase text-xs">{t('home.process.tag')}</span>
            </div>
            <h2 id="process-heading" className="text-4xl md:text-5xl font-black text-slate-900 font-display">
              {t('home.process.title')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 relative z-10">
            {PROCESS_STEPS.map((step, index) => (
              <div key={step.id} className="relative group text-center px-4">
                
                {/* Connecting Line (Desktop Only) */}
                {index !== PROCESS_STEPS.length - 1 && (
                  <div 
                    className="hidden md:block absolute top-12 start-1/2 w-full border-t-2 border-dashed border-slate-200 z-0 group-hover:border-primary transition-colors duration-500" 
                    aria-hidden="true" 
                  />
                )}
                
                {/* Number & Icon Container */}
                <div className="w-24 h-24 mx-auto bg-slate-50 border-2 border-primary/20 rounded-full flex items-center justify-center text-primary mb-8 relative z-10 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-500 shadow-sm group-hover:shadow-xl group-hover:-translate-y-2">
                  {/* Subtle Number background */}
                  <span className="absolute -top-2 -right-2 text-5xl font-black text-slate-100 group-hover:text-primary/20 transition-colors duration-500 z-0 select-none">
                    0{step.id}
                  </span>
                  <div className="relative z-10">
                    {step.icon}
                  </div>
                </div>

                {/* Text Content */}
                <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-primary transition-colors duration-300">
                  {t(`home.process.step${step.id}.title`)}
                </h3>
                <p className="text-slate-500 leading-relaxed group-hover:text-slate-700 transition-colors duration-300">
                  {t(`home.process.step${step.id}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default React.memo(WorkingProcessSection);
