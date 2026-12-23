import React, { memo } from "react";
import { 
  Facebook, 
  Instagram, 
  MapPin, 
  Phone, 
  Mail, 
  ChevronRight, 
  Send, 
  Linkedin,
  Youtube,
  Globe
} from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

const Footer = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const isAr = isRtl;

  const socialLinks = [
    { icon: <Facebook className="w-5 h-5" />, url: "https://www.facebook.com/RealestateAlRadwan", label: "Facebook", color: "hover:bg-blue-600" },
    { icon: <Instagram className="w-5 h-5" />, url: "https://www.instagram.com/alradwan.realestate", label: "Instagram", color: "hover:bg-pink-600" },
    { icon: <Linkedin className="w-5 h-5" />, url: "#", label: "LinkedIn", color: "hover:bg-blue-700" },
    { icon: <Youtube className="w-5 h-5" />, url: "#", label: "YouTube", color: "hover:bg-red-600" },
  ];

  const quickLinks = [
    { name: t('navbar.home'), path: '/' },
    { name: t('navbar.about'), path: '/about' },
    { name: t('navbar.properties'), path: '/listings' },
    { name: t('navbar.contact'), path: '/contact' }
  ];

  const services = [
    { name: t('services.propertyManagement') },
    { name: t('services.realEstateSelling') },
    { name: t('services.consultingService') },
    { name: t('services.apartmentRent') }
  ];

  return (
    <footer className="bg-slate-950 text-slate-400 pt-24 pb-8 border-t border-white/5 relative overflow-hidden">
      {/* Decorative ambient light */}
      <div className="absolute top-0 left-1/4 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" aria-hidden="true" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none" aria-hidden="true" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        
        {/* TOP SECTION: Branding & Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5 mb-16">
          
          <div className="lg:col-span-5 space-y-8">
            <Link to="/" className="inline-flex items-center gap-4 group">
              <div className="p-3 bg-white/5 rounded-2xl border border-white/10 group-hover:border-primary/50 transition-colors">
                <img src="/img/logo.png" alt="Logo" className="w-12 h-12 object-contain" />
              </div>
              <div>
                <span className="block text-2xl font-black text-white tracking-tighter font-display uppercase">Al-Radwan</span>
                <span className="text-xs font-bold text-primary tracking-[0.3em] uppercase">{t('hero.subheadline')}</span>
              </div>
            </Link>
            <p className="text-slate-400 leading-relaxed max-w-md">
              {t('footer.description')}
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a 
                  key={social.label}
                  href={social.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={`w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 transition-all duration-300 hover:text-white hover:-translate-y-1 shadow-lg group ${social.color}`}
                  aria-label={social.label}
                >
                  <div className="group-hover:scale-110 transition-transform">
                    {social.icon}
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="bg-white/[0.03] p-8 md:p-10 rounded-[2.5rem] border border-white/5 backdrop-blur-sm relative overflow-hidden">
               <div className="relative z-10">
                  <h4 className="text-2xl font-bold text-white mb-3">{t('footer.newsletter.title') || "Subscribe to our Newsletter"}</h4>
                  <p className="text-slate-400 mb-8 text-sm">{t('footer.newsletter.desc') || "Stay updated with the latest properties and market trends in Egypt."}</p>
                  
                  <form className="relative group">
                    <input 
                      type="email" 
                      placeholder={t('footer.newsletter.placeholder') || "Enter your email..."}
                      className="w-full bg-slate-900 border border-white/10 rounded-2xl py-4 px-6 text-white placeholder:text-slate-600 focus:outline-none focus:border-primary/50 transition-all"
                    />
                    <button 
                      type="submit" 
                      className="absolute top-2 right-2 bottom-2 bg-primary text-white px-6 rounded-xl font-bold flex items-center gap-2 hover:bg-primary/90 transition-all active:scale-95"
                      aria-label="Subscribe"
                    >
                      <span className="hidden md:inline">{t('footer.newsletter.button') || "Join"}</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
               </div>
               {/* Abstract circles */}
               <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-2xl" />
            </div>
          </div>
        </div>

        {/* MIDDLE SECTION: Links Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">
          
          <div className="space-y-8">
            <h5 className="text-white font-bold text-lg flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary" />
              {t('footer.quickLinks')}
            </h5>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="flex items-center gap-2 hover:text-white transition-colors group no-underline">
                    <ChevronRight className={`w-4 h-4 text-primary opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all ${isRtl ? 'rotate-180 group-hover:translate-x-2' : ''}`} />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            <h5 className="text-white font-bold text-lg flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary" />
              {t('footer.services')}
            </h5>
            <ul className="space-y-4">
              {services.map((service) => (
                <li key={service.name}>
                  <a href="#" className="flex items-center gap-2 hover:text-white transition-colors group no-underline">
                    <ChevronRight className={`w-4 h-4 text-primary opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all ${isRtl ? 'rotate-180 group-hover:translate-x-2' : ''}`} />
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            <h5 className="text-white font-bold text-lg flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary" />
              {t('footer.contactInfo')}
            </h5>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <MapPin className="text-primary w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="block text-slate-500 text-xs uppercase font-bold tracking-wider">{t('contact.info.address')}</span>
                  <span className="text-sm leading-relaxed">{t('contact.info.locationText')}</span>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Phone className="text-primary w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="block text-slate-500 text-xs uppercase font-bold tracking-wider">{t('contact.info.phone')}</span>
                  <a href="tel:+201106033676" className="text-sm font-bold text-white no-underline">+20 110 603 3676</a>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* BOTTOM SECTION: Legal & Credits */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-xs font-bold uppercase tracking-[0.2em]">
          <div className="flex items-center gap-6">
            <p className="text-slate-500">
              © {new Date().getFullYear()} AL-RADWAN. {t('footer.rights')?.toString().includes('.') ? t('footer.rights').toString().split('.')[1] : (isAr ? "جميع الحقوق محفوظة" : "All Rights Reserved")}
            </p>
          </div>
          <div className="flex items-center gap-8">
            <a href="#" className="text-slate-500 hover:text-white transition-colors">{t('footer.terms')}</a>
            <a href="#" className="text-slate-500 hover:text-white transition-colors">{t('footer.privacy')}</a>
            <span className="text-slate-700 hidden md:inline">|</span>
            <p className="text-slate-500">
              {isAr ? "تم التطوير بواسطة" : "Developed by"} <span className="text-primary">Al-Radwan Team</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default memo(Footer);
