import PropertyCard from "@/components/PropertyCard";
import CompoundCard from "@/components/CompoundCard";
import { useProperties } from "@/hooks/useProperties";
import { useCompounds } from "@/hooks/useCompounds";
import {
  Building2, Loader2, Search, Play, CheckCircle2, ChevronRight, Star, Shield, Award, Home, Check, Wrench, Zap, Factory, Palette, Calendar, User, Tags, MapPin, ChevronDown
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import useEmblaCarousel from "embla-carousel-react";
import { useTranslation } from "react-i18next";
import FeaturedProperties from "@/components/sections/FeaturedProperties";
import TeamSection from "@/components/sections/TeamSection";
import WorkingProcessSection from "@/components/sections/WorkingProcessSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import BlogSection from "@/components/sections/BlogSection";
import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { X } from "lucide-react";



export default function Index() {
  const { data: properties, isLoading, error } = useProperties();
  const { data: compounds, isLoading: compoundsLoading } = useCompounds();
  const { t, i18n } = useTranslation();
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchType, setSearchType] = useState("all");
  const navigate = useNavigate();



  const handleSearch = () => {
    let url = "/listings";
    const params = [];
    if (searchQuery.trim()) params.push(`search=${encodeURIComponent(searchQuery.trim())}`);
    if (searchType !== "all") params.push(`type=${searchType}`);
    
    if (params.length > 0) {
      url += `?${params.join("&")}`;
    }
    navigate(url);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="w-full">
      {/* 1. SLIDER / HERO AREA */}
      <section className="relative h-[100vh] min-h-[600px] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video autoPlay muted loop playsInline className="w-full h-full object-cover">
            <source src="/media/3.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative z-10 w-full max-w-5xl mx-auto px-4 text-center mt-16">
          <div className="inline-flex items-center gap-2 text-white mb-4 animate-fade-in">
            <Home className="w-5 h-5 text-primary" />
            <span className="tracking-wider font-semibold text-lg">{t('hero.welcome')}</span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight mb-8 drop-shadow-lg" style={{ fontFamily: "var(--font-display)" }}>
            {t('hero.headline')}
          </h1>
          <div className="w-full max-w-4xl bg-white p-2 rounded-full shadow-2xl flex flex-col md:flex-row items-center gap-2 mx-auto border border-gray-100">
            <div className="flex-[2] w-full relative flex items-center px-6 py-2 md:py-0">
              <MapPin className="w-5 h-5 text-primary mr-3 shrink-0" />
              <input
                type="text"
                placeholder={t('hero.searchPlaceholder')}
                className="w-full bg-transparent border-none text-gray-800 focus:outline-none focus:ring-0 text-base py-3 placeholder:text-gray-400 font-medium"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleKeyDown}
              />
            </div>
            
            <div className="hidden md:block w-[1px] h-10 bg-gray-200" />
            
            <div className="flex-1 w-full relative flex items-center px-6 py-2 md:py-0">
              <Home className="w-5 h-5 text-primary mr-3 shrink-0" />
              <div className="relative w-full">
                <Select value={searchType} onValueChange={setSearchType}>
                  <SelectTrigger className="w-full bg-transparent border-none text-gray-800 focus:ring-0 focus:ring-offset-0 text-base py-6 px-0 h-auto font-medium shadow-none">
                    <SelectValue placeholder={t('search.propertyType.label')} />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl border-border shadow-xl backdrop-blur-md bg-white/95">
                    <SelectItem value="all" className="py-3 focus:bg-primary/10 focus:text-primary transition-colors cursor-pointer rounded-lg">{t('search.propertyType.all')}</SelectItem>
                    <SelectItem value="Apartment" className="py-3 focus:bg-primary/10 focus:text-primary transition-colors cursor-pointer rounded-lg">{t('search.propertyType.apartment')}</SelectItem>
                    <SelectItem value="Villa" className="py-3 focus:bg-primary/10 focus:text-primary transition-colors cursor-pointer rounded-lg">{t('search.propertyType.villa')}</SelectItem>
                    <SelectItem value="Office" className="py-3 focus:bg-primary/10 focus:text-primary transition-colors cursor-pointer rounded-lg">{t('search.propertyType.office')}</SelectItem>
                    <SelectItem value="Commercial" className="py-3 focus:bg-primary/10 focus:text-primary transition-colors cursor-pointer rounded-lg">{t('search.propertyType.commercial')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <button 
              onClick={handleSearch}
              className="w-full md:w-auto bg-primary text-primary-foreground px-10 py-4 rounded-full font-bold text-base hover:bg-primary/90 transition-all flex items-center justify-center shadow-lg hover:shadow-primary/30 border-none cursor-pointer"
            >
              <Search className="w-5 h-5 mr-2" />
              {t('hero.cta')}
            </button>
          </div>
        </div>
      </section>

      {/* 2.5 LUXURY COMPOUNDS (DYNAMIC) */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-primary mb-3">
                <Building2 className="w-5 h-5" />
                <span className="font-semibold tracking-wider uppercase text-sm">{t('home.locations.tag')}</span>
              </div>
              <h2 className="text-4xl font-bold text-foreground leading-tight" style={{ fontFamily: "var(--font-display)" }}>
                {t('home.locations.title')}
              </h2>
            </div>
          </div>

          {compoundsLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-[450px] bg-muted animate-pulse rounded-[2.5rem]" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {compounds?.slice(0, 4).map((compound) => (
                <CompoundCard 
                  key={compound.id} 
                  compound={compound} 
                  variant="luxury" 
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 2. ABOUT US 1 (Jazura Intro) */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="w-full lg:w-1/2 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img src="/img/content-of-radwan/3.jpg" alt="About Us" className="w-full h-[500px] object-cover" />
              </div>
            </div>
            <div className="w-full lg:w-1/2">
              <div className="inline-flex items-center gap-2 text-primary mb-3">
                <div className="w-2 h-2 bg-primary"></div>
                <span className="font-semibold tracking-wider">{t('home.jazura.tag')}</span>
              </div>
              <h2 className="text-4xl font-bold mb-6 text-foreground leading-tight" style={{ fontFamily: "var(--font-display)" }}>
                {t('home.jazura.title')}
              </h2>
              <div className="text-muted-foreground space-y-4 text-lg leading-relaxed">
                <p>{t('home.jazura.desc')}</p>
                <ul className="space-y-2 mt-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="text-primary w-5 h-5 shrink-0" />
                      {t(`home.jazura.check${i}`)}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 flex items-center gap-6">
                <Link to="/about" className="btn-primary-custom px-8 py-3 rounded-lg font-bold">{t('navbar.about')}</Link>
                <img src="/img/icons/icon-img/author-sign.png" alt="Al-Radwan Real Estate founder signature" className="h-12 opacity-50" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT US 2 (Services) */}
      <section className="py-24 relative bg-[#0a0a0a] border-t border-border overflow-hidden">
        {/* Abstract animated gradient background */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2" />
        
        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 items-center text-white">
            <div className="w-full lg:w-1/2">
              <div className="inline-flex items-center gap-2 text-primary mb-4 p-2 pr-4 bg-primary/10 rounded-full border border-primary/20 backdrop-blur-sm w-fit">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse ml-2"></span>
                <span className="font-semibold tracking-wider text-xs uppercase">{t('home.servicesSec.tag')}</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-white" style={{ fontFamily: "var(--font-display)" }}>
                {t('home.servicesSec.title')}
              </h2>
              <p className="mb-8 text-gray-400 text-lg leading-relaxed">{t('home.servicesSec.desc')}</p>
              
              <div className="space-y-4 mb-10">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex items-start gap-3">
                     <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                     <p className="text-gray-300 leading-relaxed font-medium">{t(`home.servicesSec.promo${i}`)}</p>
                  </div>
                ))}
              </div>

              <Link to="/listings" className="inline-flex items-center justify-center gap-2 bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-gray-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]">
                {t('home.servicesSec.cta')}
                <ChevronRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>

            <div className="w-full lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
              {[
                { title: t('services.propertyManagement'), id: 'propertyManagement', icon: <Home className="w-8 h-8 text-primary group-hover:text-white transition-colors" /> },
                { title: t('services.realEstateSelling'), id: 'realEstateSelling', icon: <Zap className="w-8 h-8 text-primary group-hover:text-white transition-colors" /> },
                { title: t('services.consultingService'), id: 'consultingService', icon: <Building2 className="w-8 h-8 text-primary group-hover:text-white transition-colors" /> },
                { title: t('services.apartmentRent'), id: 'apartmentRent', icon: <Palette className="w-8 h-8 text-primary group-hover:text-white transition-colors" /> }
              ].map((item, i) => (
                <div 
                  key={i} 
                  className={`group relative bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 hover:bg-white/10 hover:border-primary/50 transition-all duration-500 overflow-hidden shadow-2xl ${i % 2 !== 0 ? 'sm:translate-y-8' : ''}`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="relative z-10 flex flex-col h-full">
                    <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-500 shadow-inner">
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-white">{item.title}</h3>
                    <p className="text-gray-400 text-sm mb-6 flex-1 leading-relaxed group-hover:text-gray-300 transition-colors">
                      {t(`services.${item.id}`)}
                    </p>
                    
                    <div className="flex items-center gap-2 text-primary text-sm font-bold mt-auto group-hover:gap-3 transition-all cursor-pointer">
                      <span className="group-hover:text-white transition-colors">{t('propertyCard.ctaView')}</span> 
                      <ChevronRight size={16} className="rtl:rotate-180 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. RECENT PROJECTS (FEATURED PROPERTIES) */}
      <FeaturedProperties properties={properties} isLoading={isLoading} />



      {/* 5. SPECIALIZATION & FEATURES */}
      <section className="py-32 bg-white relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="absolute -right-40 -top-40 w-96 h-96 bg-primary/5 rounded-full blur-[80px]" />
        
        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            
            {/* Left Content */}
            <div className="w-full lg:w-1/2">
              <div className="inline-flex items-center gap-2 text-primary mb-6">
                <span className="w-8 h-[2px] bg-primary"></span>
                <h6 className="font-bold tracking-widest text-sm uppercase">{t('home.specialization.tag')}</h6>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-extrabold mb-8 text-foreground leading-[1.1]" style={{ fontFamily: "var(--font-display)" }}>
                {t('home.specialization.title')}
              </h2>
              
              <p className="text-muted-foreground text-lg mb-10 leading-relaxed max-w-xl">
                {i18n.language === 'ar' 
                  ? 'نحن نضع معايير جديدة في سوق العقارات من خلال تقديم جودة لا تقبل المساومة وتصاميم تواكب المستقبل.'
                  : 'We set new standards in the real estate market by delivering uncompromising quality and future-proof designs.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-8 text-foreground">
                {[
                  { text: t('about.features.quality'), delay: "delay-0" },
                  { text: t('about.features.design'), delay: "delay-75" },
                  { text: t('navbar.properties'), delay: "delay-150" },
                  { text: t('about.subtitle'), delay: "delay-200" },
                  { text: t('about.features.service'), delay: "delay-[250ms]" },
                  { text: t('about.features.trust'), delay: "delay-300" }
                ].map((feature, i) => (
                  <div key={i} className={`flex items-start gap-4 group cursor-default transition-all duration-500 hover:-translate-y-1`}>
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-primary transition-colors">
                      <Check className="text-primary w-3.5 h-3.5 group-hover:text-white transition-colors" />
                    </div>
                    <span className="font-semibold text-sm md:text-base group-hover:text-primary transition-colors">{feature.text}</span>
                  </div>
                ))}
              </div>

              <div className="mt-14 flex items-center gap-6">
                 <Link to="/about" className="bg-foreground text-background px-8 py-4 rounded-full font-bold hover:bg-primary hover:text-white transition-all shadow-lg hover:shadow-primary/30">
                   {t('navbar.about')}
                 </Link>
                 <span className="text-muted-foreground font-medium hidden sm:inline-block">/</span>
                 <button 
                  onClick={() => setIsVideoOpen(true)}
                  className="inline-flex items-center gap-3 group cursor-pointer text-foreground font-bold hover:text-primary transition-colors bg-transparent border-none"
                >
                  <div className="w-12 h-12 rounded-full border-2 border-primary border-dashed flex items-center justify-center group-hover:animate-[spin_4s_linear_infinite]">
                     <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                       <Play className="w-3.5 h-3.5 text-white ml-0.5 rtl:mr-0.5 rtl:ml-0" fill="currentColor" />
                     </div>
                  </div>
                  <span className="border-b-2 border-transparent group-hover:border-primary pb-0.5">{t('home.specialization.watchVideo')}</span>
                </button>
              </div>
            </div>

            {/* Right Image Composition */}
            <div className="w-full lg:w-1/2 relative lg:h-[600px] flex items-center justify-center">
              {/* Main Image */}
              <div className="relative w-full max-w-md aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl z-10 group">
                <img 
                  src="/img/content-of-radwan/3.jpg" 
                  alt="Features" 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
                
                {/* Floating Metric Card inside image */}
                <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-white transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="flex items-center justify-between">
                     <div>
                       <p className="text-3xl font-bold">15+</p>
                       <p className="text-sm text-gray-200 uppercase tracking-widest">{t('home.stats.years')}</p>
                     </div>
                     <Award className="w-10 h-10 text-primary" />
                  </div>
                </div>
              </div>

              {/* Offset Decorative Image */}
              <div className="absolute -right-8 bottom-12 w-64 h-64 rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white z-20 hidden md:block group">
                <img 
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80" 
                  alt="Luxury Detail" 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
              </div>

              {/* Abstract Dots Pattern */}
              <div className="absolute -left-12 top-12 z-0 hidden lg:grid grid-cols-5 gap-3 opacity-30">
                {[...Array(25)].map((_, i) => (
                  <div key={i} className="w-2 h-2 rounded-full bg-primary" />
                ))}
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* 6. TEAM */}
      <TeamSection />

      {/* 7. WORKING PROCESS */}
      <WorkingProcessSection />

      {/* 8. STATS */}
      <section className="py-16 bg-muted/20 border-b border-border">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { val: "15", label: t('home.stats.years') },
              { val: "62", label: t('home.stats.projects') },
              { val: "50", label: t('home.stats.partners') },
              { val: "99", label: t('home.stats.clients') }
            ].map((stat, i) => (
              <div key={i}>
                <div className="relative w-32 h-32 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center border-4 border-primary/20">
                  <div className="absolute inset-0 border-4 border-primary rounded-full" style={{ clipPath: `polygon(0 0, 100% 0, 100% ${stat.val}%, 0 ${stat.val}%)` }}></div>
                  <span className="text-3xl font-bold text-foreground">{stat.val}<sup className="text-lg">+</sup></span>
                </div>
                <h3 className="font-bold text-lg">{stat.label}</h3>
                <p className="text-sm text-muted-foreground mt-1">{t('home.stats.tag')}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS */}
      <TestimonialsSection />

      {/* 10. BLOG */}
      <BlogSection />

      {/* 11. FEATURED DEVELOPERS AREA */}
      <section className="py-20 bg-muted/30 border-b border-border text-center overflow-hidden">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="mb-12">
            <h6 className="text-primary font-bold uppercase tracking-wider mb-2">{t('home.developers.tag')}</h6>
            <h2 className="text-4xl font-bold text-foreground" style={{ fontFamily: "var(--font-display)" }}>{t('home.developers.title')}</h2>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16">
            {[
              { id: 'mountain-view', name: 'Mountain View', img: '/img/brand-logo/mountain-view.png' },
              { id: 'emaar', name: 'EMAAR', img: '/img/brand-logo/emmar-misr (1) (1) (1).png' },
              { id: 'palm-hills', name: 'Palm Hills', img: '/img/brand-logo/152-1524787_follow-us-palm-hills-egypt-hd-png-download (1).png' },
              { id: 'la-vista', name: 'La Vista', img: '/img/brand-logo/lavista2.webp' },
              { id: 'sodic', name: 'SODIC', img: '/img/brand-logo/idJo6ivnrF_1767483204982.png' }
            ].map((developer) => (
              <div 
                key={developer.id}
                onClick={() => navigate(`/listings?search=${developer.name}`)}
                className="group relative cursor-pointer"
              >
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-white shadow-sm border border-border/50 flex items-center justify-center p-6 group-hover:shadow-xl group-hover:-translate-y-2 transition-all duration-300">
                  <img 
                    src={developer.img} 
                    alt={developer.name} 
                    className={`max-w-full max-h-full object-contain ${developer.id === 'emaar' ? 'filter invert dark:invert-0' : ''}`} 
                  />
                </div>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 group-hover:translate-y-4 transition-all duration-300">
                   <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap shadow-md">
                     {developer.name}
                   </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Bar - Luxury Layout */}
      <section className="relative py-28 overflow-hidden bg-gray-900 border-t border-white/10">
        {/* Background Image with Parallax-style effect */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80" 
            alt="Luxury Home Desktop" 
            className="w-full h-full object-cover object-center opacity-30 mix-blend-overlay"
          />
          {/* Deep dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 to-transparent" />
        </div>

        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 md:p-16 rounded-[3rem] shadow-2xl flex flex-col md:flex-row items-center justify-between gap-10">
            {/* Left side text */}
            <div className="max-w-2xl text-center md:text-start rtl:md:text-right">
              <div className="inline-flex items-center gap-3 mb-6 bg-primary/20 border border-primary/30 px-4 py-2 rounded-full">
                <div className="w-2 h-2 rounded-full bg-primary animate-ping" />
                <span className="text-primary font-bold text-sm tracking-widest uppercase">{t('home.cta.title')}</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white leading-tight" style={{ fontFamily: "var(--font-display)" }}>
                {t('home.cta.desc')}
              </h2>
              <p className="text-gray-400 text-lg">
                {i18n.language === 'ar' 
                  ? 'سواء كنت تبحث عن منزل أحلامك أو فرصة استثمارية ذهبية، مستشارونا العقاريون متاحون لمساعدتك في كل خطوة.'
                  : 'Whether you are looking for your dream home or a golden investment opportunity, our real estate consultants are available to help you every step of the way.'}
              </p>
            </div>

            {/* Right side buttons */}
            <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full md:w-auto">
              <Link 
                to="/contact" 
                className="inline-flex items-center justify-center gap-3 bg-primary text-white px-8 py-5 rounded-full font-bold text-lg hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(255,165,0,0.4)] hover:shadow-[0_0_30px_rgba(255,165,0,0.6)] hover:-translate-y-1 w-full sm:w-auto"
              >
                {t('home.cta.btn')} 
                <ChevronRight className="w-5 h-5 rtl:rotate-180" />
              </Link>
              <button 
                onClick={() => window.open('https://wa.me/201106033676', '_blank')}
                className="inline-flex items-center justify-center gap-3 bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-5 rounded-full font-bold text-lg hover:bg-white/20 transition-all w-full sm:w-auto"
              >
                <div className="w-5 h-5 opacity-80" dangerouslySetInnerHTML={{__html: '<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>'}} />
                {t('contact.form.whatsapp') || 'WhatsApp'}
              </button>
            </div>
          </div>
        </div>
      </section>
      
      <Dialog open={isVideoOpen} onOpenChange={setIsVideoOpen}>
        <DialogContent className="max-w-4xl p-0 bg-black border-none overflow-hidden h-[80vh] flex items-center justify-center">
          <DialogHeader className="sr-only">
             <DialogTitle>{t('home.specialization.watchVideo')}</DialogTitle>
          </DialogHeader>
          <div className="relative w-full h-full flex items-center justify-center">
            <video 
              controls 
              autoPlay 
              className="w-full max-h-full"
            >
              <source src="/media/video-4.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <button 
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-4 right-4 z-50 text-white bg-black/50 p-2 rounded-full hover:bg-black/80 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
