import React from "react";
import { useTranslation } from "react-i18next";
import { Facebook, MessageCircle, Instagram, Share2 } from "lucide-react";

// Types for better maintainability
interface TeamMember {
  id: number;
  name_en: string;
  name_ar: string;
  role_en: string;
  role_ar: string;
  image: string;
  socials: {
    facebook?: string;
    whatsapp?: string;
    instagram?: string;
  };
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 1,
    name_en: "Eng. Tarek Radwan",
    name_ar: "م/ طارق رضوان",
    role_en: "CEO & Founder",
    role_ar: "الرئيس التنفيذي والمؤسس",
    image: "/img/team/10.jpg",
    socials: { facebook: "https://www.facebook.com/RealestateAlRadwan", whatsapp: "201106033676", instagram: "https://www.threads.net/@alradwan.realestate" }
  },
  {
    id: 2,
    name_en: "Eng. Ahmed Mostafa",
    name_ar: "م/ أحمد مصطفى",
    role_en: "Lead Property Consultant",
    role_ar: "كبير مستشاري العقارات",
    image: "/img/team/10.jpg",
    socials: { facebook: "https://www.facebook.com/RealestateAlRadwan", whatsapp: "201106033676", instagram: "https://www.threads.net/@alradwan.realestate" }
  },
  {
    id: 3,
    name_en: "Ms. Sarah Mohamed",
    name_ar: "أ/ سارة محمد",
    role_en: "Sales Manager",
    role_ar: "مديرة المبيعات",
    image: "/img/team/10.jpg",
    socials: { facebook: "https://www.facebook.com/RealestateAlRadwan", whatsapp: "201106033676", instagram: "https://www.threads.net/@alradwan.realestate" }
  }
];

const TeamSection = () => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  return (
    <section className="py-24 bg-slate-50/50" aria-labelledby="team-heading">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Header with improved typography */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 text-primary mb-4 bg-primary/5 px-4 py-1.5 rounded-full border border-primary/10">
             <Share2 className="w-4 h-4" />
             <span className="font-bold tracking-[0.2em] uppercase text-xs">{t('home.team.tag')}</span>
          </div>
          <h2 id="team-heading" className="text-4xl md:text-5xl font-black text-slate-900 font-display">
            {t('home.team.title')}
          </h2>
        </div>

        {/* Responsive Grid: 1 col on mobile, 2 on tablet, 3 on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {TEAM_MEMBERS.map((member) => (
            <div 
              key={member.id} 
              className="group relative bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100"
            >
              {/* Image with sophisticated zoom effect */}
              <div className="aspect-[4/5] overflow-hidden relative">
                <img 
                  src={member.image} 
                  alt={isAr ? member.name_ar : member.name_en} 
                  className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                  loading="lazy"
                />
                
                {/* Floating Social Glassmorphism Card */}
                <div className="absolute inset-x-0 bottom-6 flex justify-center translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 z-20">
                  <div className="bg-white/80 backdrop-blur-md px-6 py-3 rounded-2xl flex gap-6 shadow-xl border border-white/40">
                    <a 
                      href={member.socials.facebook} 
                      className="text-slate-600 hover:text-blue-600 transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${member.name_en}'s Facebook`}
                    >
                      <Facebook className="w-5 h-5" />
                    </a>
                    <a 
                      href={`https://wa.me/${member.socials.whatsapp}`} 
                      className="text-slate-600 hover:text-green-500 transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Contact ${member.name_en} on WhatsApp`}
                    >
                      <MessageCircle className="w-5 h-5" />
                    </a>
                    <a 
                      href={member.socials.instagram} 
                      className="text-slate-600 hover:text-pink-600 transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${member.name_en}'s Instagram`}
                    >
                      <Instagram className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Text Content with accent background */}
              <div className="p-8 text-center bg-white relative">
                {/* Subtle top accent line */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-primary/20 rounded-full group-hover:w-24 group-hover:bg-primary transition-all duration-500" />
                
                <h3 className="text-2xl font-bold mb-2 text-slate-900">
                  {isAr ? member.name_ar : member.name_en}
                </h3>
                <p className="text-primary font-bold text-sm tracking-wide uppercase">
                  {isAr ? member.role_ar : member.role_en}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default React.memo(TeamSection);
