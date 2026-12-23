import React, { useState, useEffect, memo } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { LogOut, Menu, X, Globe, Phone, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const { user, signOut } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { t, i18n } = useTranslation();
  const location = useLocation();

  // 1. SCROLL LISTENER for Glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleLanguage = () => {
    const nextLang = i18n.language === 'ar' ? 'en' : 'ar';
    i18n.changeLanguage(nextLang);
  };

  const navLinks = [
    { name: t('navbar.home'), path: '/' },
    { name: t('navbar.properties'), path: '/listings' },
    { name: t('navbar.about'), path: '/about' },
    { name: t('navbar.contact'), path: '/contact' },
  ];

  const isRtl = i18n.language === 'ar';

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        (isScrolled || location.pathname !== '/')
          ? "bg-white/80 backdrop-blur-md border-slate-200 py-3 shadow-sm" 
          : "bg-transparent border-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between">
          
          {/* LOGO */}
          <Link 
            to="/" 
            className="flex items-center gap-3 no-underline group"
          >
            <div className={cn(
              "p-2 rounded-xl transition-all duration-300",
              isScrolled ? "bg-primary/10" : "bg-white/20 backdrop-blur-sm"
            )}>
              <img src="/img/logo.png" alt="Logo" className="w-10 h-10 object-contain" />
            </div>
            <span 
              className={cn(
                "text-2xl font-black tracking-tighter transition-colors font-display",
                (isScrolled || location.pathname !== '/') ? "text-slate-900" : "text-white drop-shadow-md"
              )}
            >
              AL-RADWAN
            </span>
          </Link>

          {/* DESKTOP NAV */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link 
                    key={link.path}
                    to={link.path} 
                    className={cn(
                      "px-4 py-2 text-sm font-bold transition-all relative no-underline group",
                      (isScrolled || location.pathname !== '/')
                        ? (isActive ? "text-primary" : "text-slate-600 hover:text-primary")
                        : (isActive ? "text-white" : "text-white/80 hover:text-white")
                    )}
                  >
                    {link.name}
                    {/* Active Indicator */}
                    <span 
                      className={cn(
                        "absolute bottom-0 left-4 right-4 h-0.5 rounded-full transition-all duration-300",
                        isActive 
                          ? ((isScrolled || location.pathname !== '/') ? "bg-primary scale-100" : "bg-white scale-100") 
                          : "bg-transparent scale-0 group-hover:scale-50 group-hover:bg-primary/50"
                      )} 
                    />
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-4 border-l border-slate-200/20 pl-8 ml-4">
              {/* Language Toggle */}
              <button 
                onClick={toggleLanguage}
                className={cn(
                  "flex items-center gap-2 px-3 py-1.5 rounded-full transition-all text-xs font-black border uppercase tracking-wider",
                  (isScrolled || location.pathname !== '/')
                    ? "bg-slate-100 border-slate-200 text-slate-700 hover:bg-primary/10 hover:border-primary/20 hover:text-primary"
                    : "bg-white/10 border-white/20 text-white hover:bg-white/20"
                )}
              >
                <Globe className="w-3.5 h-3.5" />
                {i18n.language === 'ar' ? 'English' : 'العربية'}
              </button>

              {/* AUTH / CTA */}
              {user ? (
                <div className="flex items-center gap-4">
                  <Link 
                    to="/admin" 
                    className={cn(
                      "flex items-center gap-2 text-sm font-bold no-underline transition-colors",
                      (isScrolled || location.pathname !== '/') ? "text-slate-700 hover:text-primary" : "text-white/90 hover:text-white"
                    )}
                  >
                    {t('navbar.admin')}
                  </Link>
                  <button 
                    onClick={signOut} 
                    className="p-2 rounded-full hover:bg-red-50 hover:text-red-600 transition-colors text-slate-400"
                    aria-label={t('navbar.logout')}
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <Link 
                  to="/contact" 
                  className={cn(
                    "flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm transition-all shadow-lg active:scale-95 group",
                    (isScrolled || location.pathname !== '/')
                      ? "bg-primary text-white shadow-primary/20 hover:bg-primary/90" 
                      : "bg-white text-primary shadow-white/10 hover:bg-slate-50"
                  )}
                >
                  <Phone className="w-4 h-4" />
                  {t('navbar.contact')}
                  <ArrowRight className={cn(
                    "w-4 h-4 transition-transform group-hover:translate-x-1",
                    isRtl ? "rotate-180 group-hover:-translate-x-1" : ""
                  )} />
                </Link>
              )}
            </div>
          </div>
          
          {/* MOBILE TOGGLE */}
          <div className="lg:hidden flex items-center gap-4">
             <button 
               onClick={toggleLanguage}
               className={cn(
                 "p-2 rounded-lg border transition-all",
                 (isScrolled || location.pathname !== '/')
                   ? "bg-slate-100 border-slate-200 text-slate-700"
                   : "bg-white/10 border-white/20 text-white"
               )}
               aria-label="Language"
             >
               <Globe className="w-5 h-5" />
             </button>
             <button 
               onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
               className={cn(
                 "p-2 rounded-lg transition-all",
                 (isScrolled || location.pathname !== '/') ? "bg-primary text-white" : "bg-white text-primary"
               )}
               aria-label="Toggle Menu"
             >
               {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
             </button>
          </div>
        </div>
      </div>
      
      {/* MOBILE MENU DRAWER */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden"
            />
            
            {/* Drawer */}
            <motion.div 
              initial={{ x: isRtl ? "-100%" : "100%" }}
              animate={{ x: 0 }}
              exit={{ x: isRtl ? "-100%" : "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className={cn(
                "fixed top-0 bottom-0 w-[80%] max-w-sm bg-white z-50 lg:hidden shadow-2xl flex flex-col",
                isRtl ? "left-0" : "right-0"
              )}
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <span className="text-xl font-black text-primary font-display">AL-RADWAN</span>
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 rounded-full bg-slate-50 text-slate-400 hover:text-slate-900 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto py-8 px-6 space-y-2">
                {navLinks.map((link) => (
                  <Link 
                    key={link.path}
                    to={link.path} 
                    onClick={() => setIsMobileMenuOpen(false)} 
                    className={cn(
                      "flex items-center justify-between p-4 rounded-2xl text-lg font-bold transition-all",
                      location.pathname === link.path 
                        ? "bg-primary/5 text-primary" 
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    )}
                  >
                    {link.name}
                    <ArrowRight className={cn("w-5 h-5 opacity-40", isRtl ? "rotate-180" : "")} />
                  </Link>
                ))}
              </div>

              <div className="p-8 border-t border-slate-100 bg-slate-50/50">
                {user ? (
                  <div className="space-y-4">
                    <Link 
                      to="/admin" 
                      onClick={() => setIsMobileMenuOpen(false)} 
                      className="flex items-center gap-3 p-4 bg-white rounded-2xl text-slate-900 font-bold shadow-sm"
                    >
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                        <img src="/img/logo.png" alt="Admin" className="w-4 h-4 object-contain" />
                      </div>
                      {t('navbar.admin')}
                    </Link>
                    <button 
                      onClick={() => { signOut(); setIsMobileMenuOpen(false); }} 
                      className="w-full flex items-center gap-3 p-4 text-red-600 font-bold hover:bg-red-50 transition-colors rounded-2xl"
                    >
                      <LogOut className="w-5 h-5" />
                      {t('navbar.logout')}
                    </button>
                  </div>
                ) : (
                  <Link 
                    to="/login" 
                    onClick={() => setIsMobileMenuOpen(false)} 
                    className="flex items-center justify-center gap-3 p-5 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/20"
                  >
                    {t('navbar.login')}
                    <ArrowRight className={cn("w-5 h-5", isRtl ? "rotate-180" : "")} />
                  </Link>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default memo(Navbar);
